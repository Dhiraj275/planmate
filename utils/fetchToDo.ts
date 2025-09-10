import { ref, onValue } from "firebase/database";
import { database } from "../firebase/firebase";
import Task from "../interface/Task";

// 🔹 Fetch ALL tasks except "daily"
const fetchTasks = (
  uid: string,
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

    // Exclude daily repeating tasks
    const filtered = list
      .filter((task) => task.repeat !== "daily")
      .sort((a, b) => a.startDateTime - b.startDateTime);

    resolve(filtered);
  });
};

export default fetchTasks;
