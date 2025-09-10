interface Task {
    id: string;
    title: string;
    startDateTime: number;
    endDateTime: number;
    color: string;
    repeat: "once" | "daily" | "weekly" | "monthly";
    isDone?: boolean; // Will be removed for daily tasks
}

export default Task;