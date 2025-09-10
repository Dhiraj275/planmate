import { ScrollView } from "react-native";
import { useContext, useState } from "react";
import Task from "../interface/Task";
import { SafeAreaView } from "react-native-safe-area-context";

import { TaskHeader } from "../components/tasks/TaskHeader";
import { TaskInput } from "../components/tasks/TaskInput";
import { TaskDateTimePicker } from "../components/tasks/TaskDateTimePicker";
import { TaskDurationSelector } from "../components/tasks/TaskDurationSelector";
import { TaskColorSelector } from "../components/tasks/TaskColorSelector";
import { TaskRepeatSelector } from "../components/tasks/TaskRepeatSelector";
import { TaskButton } from "../components/tasks/TaskButton";
import { router, useLocalSearchParams } from "expo-router";
import { ref, set } from "firebase/database";
import { database } from "../firebase/firebase";
import { GlobalContext } from "../provider/GlobalProvider";

const TASK_COLORS = ["#3B82F6", "#22C55E", "#EAB308", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#F97316", "#14B8A6", "#A855F7"];
const DURATION_OPTIONS = [1, 5, 15, 30, 45, 60];
const REPEAT_OPTIONS = ["once", "daily"];

export default function EditTask({ route }: any) {
    const { task } = useLocalSearchParams();
    const { user, setRefetchTrigger } = useContext(GlobalContext)!;
    const existingTask: Task = task ? JSON.parse(task as string) : null;
    const [taskData, setTaskData] = useState<Task>(existingTask);
    const [date, setDate] = useState(new Date());
    const [duration, setDuration] = useState((taskData.endDateTime - taskData.startDateTime) / 60_000);
    const handleUpdate = () => {
        const taskRef = ref(database, `/users/${user?.uid}/tasks/${taskData.id}`);
        set(taskRef, { ...taskData, id: null });
        setRefetchTrigger(prev => prev + 1)
        router.back();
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
        <SafeAreaView className="bg-secondary flex-1 px-4">
            <TaskHeader title="Edit" />
            <ScrollView className="flex-1">
                <TaskInput value={taskData.title} onChange={(title) => setTaskData({ ...taskData, title })} />
                <TaskDateTimePicker date={new Date(taskData.startDateTime)} onTimeChange={handleTimeChange} onDateChange={handleDateChange} />
                <TaskDurationSelector selected={duration} options={DURATION_OPTIONS} onSelect={handleDurationSelect} />
                <TaskColorSelector colors={TASK_COLORS} selected={taskData.color} onSelect={(color) => setTaskData({ ...taskData, color })} />
            </ScrollView>
            <TaskButton text="Update" className="bottom-[50px]" onPress={handleUpdate} />
        </SafeAreaView>
    );
}
