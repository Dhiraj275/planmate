import { Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { goBack } from "expo-router/build/global-state/routing";
import { useContext } from "react";
import CreateTask from "../../app/(tabs)/create";
import { TaskContext } from "../../provider/TaskProvider";

type TaskHeaderProps = {
  title: string;
};

export const TaskHeader = ({ title }: TaskHeaderProps) => {
  const { taskData } = useContext(TaskContext)!;
  return (
    <View className="flex-row items-center gap-x-4 bg-secondary-200 h-[80px] px-4 pt-[30px]">
      <Ionicons
        name="arrow-back"
        size={22}
        color={taskData.task.color}
        onPress={() => goBack()}
      />
      <Text className="text-gray-50 font-bold text-2xl">
        {title} <Text style={{color:taskData.task.color}}>Task</Text>
      </Text>
    </View>
  )
};
