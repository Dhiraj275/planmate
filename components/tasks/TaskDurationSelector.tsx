import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { TaskContext } from "../../provider/TaskProvider";

const DURATION_OPTIONS = [1, 5, 15, 30, 45, 60];

export const TaskDurationSelector = () => {
  const { duration, handleDurationChange, taskData } = useContext(TaskContext)!;
  return (<View className="mt-4">
    <Text className="text-gray-50 font-pmedium text-[18px]">How Long?</Text>
    <View className="flex-row py-1 rounded-md mt-2 bg-secondary-200 justify-evenly">
      {DURATION_OPTIONS.map((minutes) => (
        <TouchableOpacity
          key={minutes}
          onPress={() => handleDurationChange(minutes)}
          style={{
            backgroundColor: duration.duration === minutes ? taskData.task.color : "transparent",
          }}
          className="justify-center items-center rounded-md w-[55px] h-[55px]"
        >
          <Text
            style={{ color: duration.duration === minutes ? "#161622" : "#CDCDE0" }}
            className="font-pbold text-[18px]"
          >
            {minutes}m
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>)
};
