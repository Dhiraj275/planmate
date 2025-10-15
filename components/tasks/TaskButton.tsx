import { useContext } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import { TaskContext } from "../../provider/TaskProvider";

type TaskButtonProps = {
    text: string;
    className?: string;
    type?: "update" | "create"
};

export const TaskButton = ({ text, className = "", type = "create" }: TaskButtonProps) => {
    const { taskData, handleCreateTask, handleUpdateTask } = useContext(TaskContext)!;
    return (
        <View style={{ position: "absolute", bottom: type=="update" ? 30 : 10, width: "100%", left: 14 }}>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={type == "create" ? handleCreateTask : handleUpdateTask}
                style={{ backgroundColor: taskData.task.color }}
                className={`py-2 flex-row items-center justify-center rounded-xl w-full ${className}`}
            >
                <Text className="text-[16px] text-secondary font-pbold">{text}</Text>
            </TouchableOpacity>
        </View>
    )
};
