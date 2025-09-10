import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { getTimeGap } from "../../utils/timeUtils";
import Task from "../../interface/Task";
interface ToDoItemProps {
    task: Task;
    onToggleDone: (task: Task) => void;
    onOpenModal: () => void;
}
const ToDoItem = ({ task, onToggleDone, onOpenModal }: ToDoItemProps) => {
    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onOpenModal}
            style={{ backgroundColor: task.isDone ? "#363641" : "#1E1E2D" }}
            className="w-full rounded-md border-2 border-[#232533] flex-row overflow-hidden"
        >

            {/* Content */}
            <View className="py-2 px-2 justify-between flex-1">
                <View className="flex-row items-center gap-x-4">
                    <View className="flex-row justify-between">
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => task?.id && onToggleDone(task)}
                            className={`flex-row`}
                        >
                            <View className="w-[20px] h-[20px] items-center justify-center rounded-md border-primary border-[2px]">
                                {task.isDone && <Ionicons name="checkmark-sharp" size={16} color="#FF9C01" />}
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View>
                        {
                            getTimeGap(task.startDateTime, task.endDateTime).length != 0 &&

                            <Text
                                style={{
                                    textDecorationLine: task.isDone ? "line-through" : "none",
                                    color: task.isDone ? "#6D6C6C" : "#b1b1b1",
                                }}
                                className="text-md font-psemibold"
                            >
                                {getTimeGap(task.startDateTime, task.endDateTime)}
                            </Text>
                        }
                        <Text
                            style={{
                                textDecorationLine: task.isDone ? "line-through" : "none",
                                color: task.isDone ? "#7A7A7A" : "#d3cece",
                            }}
                            className="font-psemibold text-base"
                        >
                            {task.title}
                        </Text>

                    </View>
                </View>
            </View>
            {/* Color bar */}
            <View className="w-[4px] h-full" style={{ backgroundColor: task.color }} />
        </TouchableOpacity>
    )
}

export default ToDoItem