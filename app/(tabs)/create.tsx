import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useState } from "react";
import { GlobalContext } from "../../provider/GlobalProvider";
import { push, ref } from "firebase/database";
import { database } from "../../firebase/firebase";
import { router } from "expo-router";
import Task from "../../interface/Task";

import { TaskHeader } from "../../components/tasks/TaskHeader";
import { TaskInput } from "../../components/tasks/TaskInput";
import { TaskDateTimePicker } from "../../components/tasks/TaskDateTimePicker";
import { TaskDurationSelector } from "../../components/tasks/TaskDurationSelector";
import { TaskColorSelector } from "../../components/tasks/TaskColorSelector";
import { TaskRepeatSelector } from "../../components/tasks/TaskRepeatSelector";
import { TaskButton } from "../../components/tasks/TaskButton";

const TASK_COLORS = ["#3B82F6", "#22C55E", "#EAB308", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#F97316", "#14B8A6", "#A855F7"];
const DURATION_OPTIONS = [1, 5, 15, 30, 45, 60];
const REPEAT_OPTIONS = ["once", "daily"];

export default function CreateTask() {
  const { user } = useContext(GlobalContext)!;
  const [date, setDate] = useState(new Date());
  const [duration, setDuration] = useState(1);
  const [taskData, setTaskData] = useState<Task>({
    id: null,
    title: "",
    startDateTime: date.getTime(),
    endDateTime: date.getTime() + 60_000,
    color: TASK_COLORS[0],
    repeat: "once",
    isDone: false,
  });

  const handleSubmit = () => {
    const task = { ...taskData };
    const databaseTaskRef = ref(database, `users/${user?.uid}/tasks`);
    push(databaseTaskRef, task);
    router.replace("home");
  };
  // Utility: strip seconds + milliseconds
  const stripToMinutes = (d: Date) => {
    const clean = new Date(d);
    clean.setSeconds(0, 0); // remove seconds + ms
    return clean;
  };
  // Handle date selection
  const handleDateChange = (_: any, selectedDate?: Date) => {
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
      }));
    }
  };
  const handleDurationSelect = (minutes: number) => {
    setDuration(minutes);
    setTaskData((prev) => {
      const cleanStart = stripToMinutes(new Date(prev.startDateTime));
      return {
        ...prev,
        endDateTime: cleanStart.getTime() + minutes * 60 * 1000,
      };
    });
  };

  // Handle time selection
  const handleTimeChange = (_: any, selectedTime?: Date) => {
    if (selectedTime) {
      const updatedDate = new Date(date);
      updatedDate.setHours(selectedTime.getHours(), selectedTime.getMinutes(), 0, 0);

      const cleanDate = stripToMinutes(updatedDate);

      setDate(cleanDate);
      setTaskData((prev) => ({
        ...prev,
        startDateTime: cleanDate.getTime(),
      }));

      handleDurationSelect(duration);
    }
  };

  return (
    <SafeAreaView className="bg-secondary flex-1 px-4" >
      <TaskHeader title="New" />
      <ScrollView className="flex-1">
        <TaskInput value={taskData.title} onChange={(title) => setTaskData({ ...taskData, title })} />
        <TaskDateTimePicker date={date} onTimeChange={handleTimeChange} onDateChange={handleDateChange} />
        <TaskDurationSelector selected={duration} options={DURATION_OPTIONS} onSelect={setDuration} />
        <TaskColorSelector colors={TASK_COLORS} selected={taskData.color} onSelect={(color) => setTaskData({ ...taskData, color })} />
        <TaskRepeatSelector selected={taskData.repeat} options={REPEAT_OPTIONS} onSelect={(repeat) => setTaskData({ ...taskData, repeat })} />
      </ScrollView>
      <TaskButton text="Continue" onPress={handleSubmit} />
    </SafeAreaView>
  );
}
