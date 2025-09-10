import { ref, onValue, set, update, remove, push } from "firebase/database";
import { database } from "../firebase/firebase";

interface Task {
    id: string;
    title: string;
    startDateTime: number;
    endDateTime: number;
    color: string;
    repeat: "once" | "daily" | "weekly" | "monthly";
    isDone?: boolean; // Will be removed for daily tasks
}

interface TaskCompletion {
    taskId: string;
    date: string; // YYYY-MM-DD
    isDone: boolean;
    completedAt?: number;
}

class TaskManager {
    private uid: string;

    constructor(uid: string) {
        this.uid = uid;
    }



    // 1. Fetch tasks for a specific date
    async fetchTasksForDate(targetDate: Date): Promise<Task[]> {
        return new Promise((resolve) => {
            const taskRef = ref(database, `users/${this.uid}/tasks`);

            onValue(taskRef, async (snapshot) => {
                const tasksData = snapshot.val();
                if (!tasksData) {
                    resolve([]);
                    return;
                }

                const dayStart = new Date(targetDate);
                dayStart.setHours(0, 0, 0, 0);
                const dayEnd = new Date(dayStart);
                dayEnd.setDate(dayEnd.getDate() + 1);

                const allTasks: Task[] = [];

                // Process each task
                for (const [taskId, task] of Object.entries(tasksData as Record<string, Task>)) {
                    const fullTask = { ...task, id: taskId };

                    if (task.repeat === "daily") {
                        // Create daily instance
                        const originalStart = new Date(task.startDateTime);
                        const originalEnd = new Date(task.endDateTime);

                        const dailyStart = new Date(dayStart);
                        dailyStart.setHours(originalStart.getHours(), originalStart.getMinutes(), 0, 0);

                        const dailyEnd = new Date(dayStart);
                        dailyEnd.setHours(originalEnd.getHours(), originalEnd.getMinutes(), 0, 0);

                        allTasks.push({
                            ...fullTask,
                            startDateTime: dailyStart.getTime(),
                            endDateTime: dailyEnd.getTime(),
                            isDone: false // Will be updated from completions
                        });
                    } else {
                        // One-time tasks - check if they fall on target date
                        if (task.startDateTime >= dayStart.getTime() &&
                            task.startDateTime < dayEnd.getTime()) {
                            allTasks.push(fullTask);
                        }
                    }
                }

                // Get completion data for this date
                const completions = await this.getCompletionsForDate(targetDate);

                // Merge completion status
                const tasksWithCompletions = allTasks.map(task => {
                    if (task.repeat === "daily") {
                        const completion = completions.get(task.id);
                        return { ...task, isDone: completion?.isDone || false };
                    }
                    return task; // One-time tasks keep their isDone from the task object
                });

                // Sort by start time
                const sortedTasks = tasksWithCompletions.sort((a, b) => a.startDateTime - b.startDateTime);

                resolve(sortedTasks);
            });
        });
    }

    // 2. Get completions for a specific date
    private async getCompletionsForDate(date: Date): Promise<Map<string, TaskCompletion>> {
        const dateStr = this.formatDate(date);
        const completionRef = ref(database, `users/${this.uid}/completions/${dateStr}`);

        return new Promise((resolve) => {
            onValue(completionRef, (snapshot) => {
                const completions = new Map<string, TaskCompletion>();
                const data = snapshot.val();

                if (data) {
                    Object.entries(data).forEach(([taskId, completion]) => {
                        completions.set(taskId, completion as TaskCompletion);
                    });
                }

                resolve(completions);
            }, { onlyOnce: true });
        });
    }

    // 4. Toggle task completion
    async toggleTaskCompletion(taskId: string, date: Date, isDone: boolean): Promise<void> {
        // First check if it's a daily task
        const taskRef = ref(database, `users/${this.uid}/tasks/${taskId}`);

        return new Promise((resolve, reject) => {
            onValue(taskRef, async (snapshot) => {
                const task = snapshot.val() as Task;

                if (!task) {
                    reject(new Error('Task not found'));
                    return;
                }

                if (task.repeat === "daily") {
                    // Update completion status for daily task
                    const dateStr = this.formatDate(date);
                    const completionRef = ref(database, `users/${this.uid}/completions/${dateStr}/${taskId}`);

                    if (isDone) {
                        const completion: TaskCompletion = {
                            taskId,
                            date: dateStr,
                            isDone: true,
                            completedAt: Date.now()
                        };
                        await set(completionRef, completion);
                    } else {
                        await remove(completionRef);
                    }
                } else {
                    // Update isDone directly for one-time tasks
                    await update(taskRef, { isDone });
                }

                resolve();
            }, { onlyOnce: true });
        });
    }

    // 5. Create new task
    async createTask(task: Omit<Task, 'id'>): Promise<string> {
        const taskRef = ref(database, `users/${this.uid}/tasks`);
        const newTaskRef = push(taskRef);
        const taskId = newTaskRef.key!;
        // Don't store isDone for daily tasks
        const taskData = task.repeat === "daily"
            ? { ...task, isDone: null }  // Remove isDone
            : task;
        try {
            await set(newTaskRef, { ...taskData, id: null });
        }
        catch (e) {
            console.log(e)
        }
        return taskId;
    }

    // 6. Get completion statistics
    async getCompletionStats(startDate: Date, endDate: Date) {
        let totalTasks = 0;
        let completedTasks = 0;
        const dailyStats: Array<{ date: string, completed: number, total: number }> = [];

        const currentDate = new Date(startDate);
        while (currentDate <= endDate) {
            const tasks = await this.fetchTasksForDate(new Date(currentDate));
            const completed = tasks.filter(t => t.isDone).length;

            totalTasks += tasks.length;
            completedTasks += completed;
            dailyStats.push({
                date: this.formatDate(currentDate),
                completed,
                total: tasks.length
            });

            currentDate.setDate(currentDate.getDate() + 1);
        }

        return {
            totalTasks,
            completedTasks,
            completionRate: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
            dailyStats
        };
    }
    deleteTask(taskId: string) {
        return new Promise((resolve, reject) => {
            const taskRef = ref(database, `users/${this.uid}/tasks/${taskId}`);
            resolve(remove(taskRef))
        })
    }
    private formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }
}

// Updated version of your original fetch function
const fetchTasks = (
    uid: string,
    date: number,
    resolve: (tasks: Task[]) => void
) => {
    const taskManager = new TaskManager(uid);
    const targetDate = new Date(date);

    taskManager.fetchTasksForDate(targetDate).then(tasks => {
        resolve(tasks);
    });
};

// Usage examples
export const useTaskManager = (uid: string) => {
    const manager = new TaskManager(uid);

    const fetchTaskForDate = (date: Date) => {
        return manager.fetchTasksForDate(date);
    };

    const toggleTask = (taskId: string, date: Date, isDone: boolean) => {
        return manager.toggleTaskCompletion(taskId, date, isDone);
    };
    const deleteTask = (taskId: string) => {
        return manager.deleteTask(taskId)
    }
    const createTask = (task: Omit<Task, 'id'>) => {
        return manager.createTask(task);
    };

    const getWeeklyStats = () => {
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - 7);
        return manager.getCompletionStats(weekStart, today);
    };

    return {
        fetchTaskForDate,
        toggleTask,
        createTask,
        getWeeklyStats,
        fetchTasksForDate: manager.fetchTasksForDate.bind(manager),
        deleteTask
    };
};

export default fetchTasks;