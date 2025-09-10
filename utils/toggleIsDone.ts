import Task from "../interface/Task";
import { useTaskManager } from "../TaskManager";

const toggleIsDone = async (task: Task, userId: string) => {
    const { toggleTask } = useTaskManager(userId);
    await toggleTask(task.id, new Date(), !task.isDone);
}
export default toggleIsDone