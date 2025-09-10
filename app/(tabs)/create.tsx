import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Task from "../../interface/Task";
import { GlobalContext } from "../../provider/GlobalProvider";

import { TaskButton } from "../../components/tasks/TaskButton";
import { TaskColorSelector } from "../../components/tasks/TaskColorSelector";
import { TaskDateTimePicker } from "../../components/tasks/TaskDateTimePicker";
import { TaskDurationSelector } from "../../components/tasks/TaskDurationSelector";
import { TaskHeader } from "../../components/tasks/TaskHeader";
import { TaskInput } from "../../components/tasks/TaskInput";
import { TaskRepeatSelector } from "../../components/tasks/TaskRepeatSelector";
import { useTaskManager } from "../../TaskManager";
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

const TASK_COLORS = ["#3B82F6", "#22C55E", "#EAB308", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#F97316", "#14B8A6", "#A855F7"];
const DURATION_OPTIONS = [1, 5, 15, 30, 45, 60];
const REPEAT_OPTIONS = ["once", "daily"];

export default function CreateTask() {
  const { user, setRefetchTrigger } = useContext(GlobalContext)!;
  const [date, setDate] = useState(new Date());
  const [duration, setDuration] = useState(1);
  const [placeholder, setPlaceholder] = useState("Read a book")
  const [taskData, setTaskData] = useState<Task>({
    id: '',
    title: "",
    startDateTime: date.getTime(),
    endDateTime: date.getTime() + 60_000,
    color: TASK_COLORS[0],
    repeat: "once",
    isDone: false,
  });

  const handleSubmit = async () => {
    const task = { ...taskData, title: taskData.title == "" ? placeholder : taskData.title };
    if (!user?.uid) return
    const { createTask } = useTaskManager(user.uid)
    console.log(await createTask(task));
    setRefetchTrigger((prev) => prev + 1)
    router.back();
  };
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * placeHolders.length)
    setPlaceholder(placeHolders[randomIndex])
    // setTaskData((prev)=>({...prev, title: placeHolders[randomIndex]}))
  }
    , [])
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
        <TaskInput value={taskData.title} placeholder={placeholder} onChange={(title) => setTaskData({ ...taskData, title })} />
        <TaskDateTimePicker date={date} onTimeChange={handleTimeChange} onDateChange={handleDateChange} />
        <TaskDurationSelector selected={duration} options={DURATION_OPTIONS} onSelect={setDuration} />
        <TaskColorSelector colors={TASK_COLORS} selected={taskData.color} onSelect={(color) => setTaskData({ ...taskData, color })} />
        <TaskRepeatSelector selected={taskData.repeat} options={REPEAT_OPTIONS} onSelect={(repeat) => setTaskData({ ...taskData, repeat })} />
      </ScrollView>
      <TaskButton text="Continue" onPress={handleSubmit} />
    </SafeAreaView>
  );
}
