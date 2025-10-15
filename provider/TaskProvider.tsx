import { createContext, memo, useCallback, useContext, useMemo, useState } from "react";
import TaskContextProps from "../interface/TaskContextProps";
import Task from "../interface/Task";
import { stripToMinutes } from "../utils/timeUtils";
import { GlobalContext } from "./GlobalProvider";
import { useTaskManager } from "../TaskManager";
import { router, useLocalSearchParams } from "expo-router";
import { database } from "../firebase/firebase";
import { ref, set } from "firebase/database";

const TaskContext = createContext<TaskContextProps | undefined>(undefined)
const TASK_COLORS = ["#FF9C01", "#22C55E", "#3B82F6", "#EF4444", "#8B5CF6", "#EC4899"];
const placeHolders = [
    "Read a book",
    "Watch a movie",
    "Go for a walk",
    "Meditation",
    "Write journal",
    "Cook dinner",
    "Practice coding",
    "Exercise at gym",
    "Call a friend",
    "Plan next day"
];



const TaskProvider = ({ children }: { children: React.ReactElement }) => {
    const { task } = useLocalSearchParams();
    const { user, setRefetchTrigger } = useContext(GlobalContext)!;
    const placeholder = useMemo(
        () => placeHolders[Math.floor(Math.random() * placeHolders.length)],
        [] // empty dependency array = run only once
    );
    const existingTask: Task = task ? JSON.parse(task as string) : null;
    const [date, setDate] = useState<Date>(existingTask ? new Date(existingTask.startDateTime) : new Date());
    const [duration, setDuration] = useState<number>(existingTask ? ((existingTask.endDateTime - existingTask.startDateTime) / 60_000) : 1);
    const [taskData, setTaskData] = useState<Task>(existingTask || {
        id: '',
        title: "",
        startDateTime: date.getTime(),
        endDateTime: date.getTime() + 60_000,
        color: TASK_COLORS[0],
        repeat: "once",
        isDone: false,
    })
    const handleDurationChange = (minutes: number) => {
        setDuration(minutes);
        setTaskData((prev) => {
            const cleanStart = stripToMinutes(new Date(prev.startDateTime));
            return {
                ...prev,
                endDateTime: cleanStart.getTime() + minutes * 60 * 1000,
            };
        });
    };
    const handleTaskColorChange = (color: string) => {
        setTaskData({ ...taskData, color })
    }
    const handleRepeatModeChange = (mode: "once" | "daily" | "weekly" | "monthly") => {
        setTaskData({ ...taskData, repeat: mode })
    }
    const handleTextChange = (value: string) => {
        setTaskData({ ...taskData, title: value })
    }
    const handleDateChange = (selectedDate: Date) => {
        if (selectedDate) {
            const updatedDate = new Date(date);
            updatedDate.setFullYear(
                selectedDate.getFullYear(),
                selectedDate.getMonth(),
                selectedDate.getDate()
            );

            const cleanDate = stripToMinutes(updatedDate);

            setDate(cleanDate);
            setTaskData((prev) => ({
                ...prev,
                startDateTime: cleanDate.getTime(),
                endDateTime: cleanDate.getTime() + duration * 60 * 1000,
            }));
        }
    }
    const handleTimeChange = (selectedTime: Date) => {
        const updatedDate = new Date(date);
        updatedDate.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);

        const cleanDate = stripToMinutes(updatedDate);

        setDate(cleanDate);
        setTaskData((prev) => ({
            ...prev,
            startDateTime: cleanDate.getTime(),
        }));

        handleDurationChange(duration);
    }

    const handleCreateTask = async () => {
        const task = { ...taskData, title: taskData.title ? taskData.title : placeholder };
        if (!user?.uid) return
        const { createTask } = useTaskManager(user.uid)
        await createTask(task);
        setRefetchTrigger((prev) => prev + 1)
        //debug purpose
        // console.log(task)
        // console.log('Start date', new Date(task.startDateTime).toLocaleString());
        // console.log('End date', new Date(task.endDateTime).toLocaleString());
        router.back();
    }
    const handleUpdateTask = () => {
        const taskRef = ref(database, `/users/${user?.uid}/tasks/${taskData.id}`);
        set(taskRef, { ...taskData, id: null });
        setRefetchTrigger(prev => prev + 1)
        router.back();
    }
    return (
        <TaskContext.Provider value={
            {
                date: { date, setDate },
                duration: { duration, setDuration },
                taskData: { task: taskData, setTask: setTaskData },
                TASK_COLORS,
                placeholder,
                handleDurationChange,
                handleTaskColorChange,
                handleRepeatModeChange,
                handleTextChange,
                handleDateChange,
                handleTimeChange,
                handleCreateTask,
                handleUpdateTask
            }
        }>
            {children}
        </TaskContext.Provider>
    )
}

export default TaskProvider
export { TaskContext };
