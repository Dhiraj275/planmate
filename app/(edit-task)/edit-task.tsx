import { useContext, useEffect, useState } from "react";
import { ScrollView } from "react-native";

import { View } from "react-native";
import { TaskButton } from "../../components/tasks/TaskButton";
import { TaskColorSelector } from "../../components/tasks/TaskColorSelector";
import { TaskDateTimePicker } from "../../components/tasks/TaskDateTimePicker";
import { TaskDurationSelector } from "../../components/tasks/TaskDurationSelector";
import { TaskHeader } from "../../components/tasks/TaskHeader";
import { TaskInput } from "../../components/tasks/TaskInput";
import { TaskRepeatSelector } from "../../components/tasks/TaskRepeatSelector";
import TaskProvider, { TaskContext } from "../../provider/TaskProvider";
import { useLocalSearchParams } from "expo-router";
import Task from "../../interface/Task";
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


export default function EditTask() {
    const { task } = useLocalSearchParams();
    const { taskData } = useContext(TaskContext)!;
    const existingTask: Task = task ? JSON.parse(task as string) : null;
    const [placeholder, setPlaceholder] = useState("Read a book")
    useEffect(() => {
        taskData.setTask(existingTask);
    }, [])
    return (
        <View className="flex-1">
            <TaskHeader title="Edit" />
            <View className="bg-secondary flex-1 px-4 pb-[50px]" >
                <ScrollView nestedScrollEnabled className="pt-[10px]">
                    <TaskInput />
                    <TaskDateTimePicker />
                    <TaskDurationSelector />
                    <TaskColorSelector />
                    <TaskRepeatSelector />
                </ScrollView>
                <TaskButton type="update" text="Continue" />
            </View>
        </View>
    );
}
