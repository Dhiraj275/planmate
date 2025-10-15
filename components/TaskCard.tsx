// components/tasks/TaskCard.tsx

import { Text, TouchableOpacity, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Task from "../interface/Task";
import { getTimeGap, parseStartTime } from "../utils/timeUtils";
import isTodayOrFuture from "../utils/isTodayOrFuture";
import { memo } from "react";

interface TaskCardProps {
    task: Task;
    onToggleDone: (task: Task) => void;
    onOpenModal: (item: Task) => void;
    selectedDate: Date;
}

const TaskCard = ({ task, onToggleDone, onOpenModal, selectedDate }: TaskCardProps) => {

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onOpenModal(task)}
            style={{ backgroundColor: task.isDone ? "#363641" : "#1E1E2D" }}
            className="w-full rounded-md border-2 border-[#232533] flex-row overflow-hidden h-[100px]"
        >
            {/* Color bar */}
            <View className="w-[4px] h-full mr-2" style={{ backgroundColor: task.color }} />

            {/* Content */}
            <View className="py-2 px-2 justify-between h-full flex-1">
                <Text
                    style={{
                        textDecorationLine: task.isDone ? "line-through" : "none",
                        color: task.isDone ? "#7A7A7A" : "#d3cece",
                    }}
                    className="font-psemibold text-base"
                >
                    {task.title}
                </Text>

                <View className="flex-row justify-between">
                    <View className="flex-row gap-x-2">
                        <Text
                            style={{
                                textDecorationLine: task.isDone ? "line-through" : "none",
                                color: task.isDone ? "#6D6C6C" : "#b1b1b1",
                            }}
                            className="text-md font-pbold"
                        >
                            {parseStartTime(task.startDateTime)}
                        </Text>
                        <Text
                            style={{
                                textDecorationLine: task.isDone ? "line-through" : "none",
                                color: task.isDone ? "#6D6C6C" : "#b1b1b1",
                            }}
                            className="text-md font-psemibold"
                        >
                            {getTimeGap(task.startDateTime, task.endDateTime)}
                        </Text>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => onToggleDone(task)}
                        className={`flex-row`}
                    >
                        <View style={{ borderColor: isTodayOrFuture(selectedDate) ? "#FF9C01" : "#363641" }} className="w-[25px] h-[25px] items-center justify-center rounded-md border-[2px]">
                            {task.isDone && <Ionicons name="checkmark-sharp" size={16} color="#FF9C01" />}
                        </View>
                    </TouchableOpacity>
                </View >
            </View >
        </TouchableOpacity >
    );
};

export default memo(TaskCard);
