import { ref, onValue } from "firebase/database";
import { database } from "../firebase/firebase"; // adjust import
import Task from "../interface/Task";

// 🔹 Combined fetch + filter
const fetchTasks = (
    uid: string,
    date: number,
    resolve: (tasks: Task[]) => void
) => {
    const taskRef = ref(database, `users/${uid}/tasks`);
    return onValue(taskRef, (snap) => {
        const taskRaw = snap.val();
        const list: Task[] = [];
        if (taskRaw) {
            for (let id in taskRaw) {
                list.push({ ...taskRaw[id], id });
            }
        }

        const dayStart = new Date(date);
        dayStart.setHours(0, 0, 0, 0);

        const dayEnd = new Date(dayStart);
        dayEnd.setDate(dayEnd.getDate() + 1);

        const filtered = list
            .flatMap((task) => {
                if (task.repeat === "daily") {
                    const start = new Date(task.startDateTime);
                    const end = new Date(task.endDateTime);

                    const clonedStart = new Date(dayStart);
                    clonedStart.setHours(start.getHours(), start.getMinutes(), 0, 0);

                    const clonedEnd = new Date(dayStart);
                    clonedEnd.setHours(end.getHours(), end.getMinutes(), 0, 0);

                    return [
                        {
                            ...task,
                            id: task.id, // unique id per day
                            uid: `${task.id}-${dayStart.getTime()}`,
                            startDateTime: clonedStart.getTime(),
                            endDateTime: clonedEnd.getTime(),
                        },
                    ];
                }

                if (
                    task.startDateTime >= dayStart.getTime() &&
                    task.startDateTime < dayEnd.getTime()
                ) {
                    return [task];
                }

                return [];
            })
            .sort((a, b) => a.startDateTime - b.startDateTime);

        resolve(filtered);
    });
};

export default fetchTasks;
