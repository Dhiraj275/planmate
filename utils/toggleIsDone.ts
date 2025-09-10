import { ref, set } from "firebase/database";
import { database } from "../firebase/firebase";
import Task from "../interface/Task";

const toggleIsDone = (task: Task, userId: string) => {
    const taskRef = ref(database, `/users/${userId}/tasks/${task.id}/isDone`);
    set(taskRef, !task.isDone);
}
export default toggleIsDone