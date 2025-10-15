import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { TaskContext } from "../../provider/TaskProvider";

const REPEAT_OPTIONS = ["once", "daily"] as const;

export const TaskRepeatSelector = () => {
  const { taskData, handleRepeatModeChange } = useContext(TaskContext)!;
  const selectedRepeatMode = taskData.task.repeat
  return (
    <View className="mt-4 mb-5">
      <Text className="text-gray-50 font-pmedium text-[18px]">How Often?</Text>
      <View className="flex-row p-2 rounded-md mt-2 bg-secondary-200 justify-evenly">
        {REPEAT_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => handleRepeatModeChange(option)}
            style={{
              backgroundColor: selectedRepeatMode === option ? taskData.task.color : "transparent",
            }}
            className="flex-1 mx-1 justify-center items-center rounded-md h-[50px]"
          >
            <Text
              style={{ color: selectedRepeatMode === option ? "#161622" : "#CDCDE0" }}
              className="font-pbold text-[18px] capitalize"
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
};
