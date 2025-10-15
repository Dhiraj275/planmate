import { Dispatch, SetStateAction } from "react";
import Task from "./Task";

interface Duration {
    duration: number;
    setDuration: SetStateAction<Dispatch<number>>
}
interface SelectedDate {
    date: Date;
    setDate: SetStateAction<Dispatch<Date>>
}
interface TaskData {
    task: Task;
    setTask: Dispatch<SetStateAction<Task>>
}
export default interface TaskContextProps {
    duration: Duration;
    date: SelectedDate;
    taskData: TaskData;
    TASK_COLORS: string[],
    placeholder: string,
    handleDurationChange: (minutes: number) => void
    handleTaskColorChange: (color: string) => void,
    handleRepeatModeChange: (mode: "once" | "daily" | "weekly" | "monthly") => void,
    handleTextChange: (value: string) => void;
    handleDateChange: (value: Date) => void;
    handleTimeChange: (date: Date) => void
    handleCreateTask: () => void;
    handleUpdateTask: () => void;

}
