interface Task {
    id: string | null;
    uid?: string;
    title: string;
    startDateTime: number;
    endDateTime: number;
    color: string;
    repeat: "once" | "daily" | string;
    isDone: boolean;
}

export default Task;