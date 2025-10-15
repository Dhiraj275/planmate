import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { TaskContext } from "../../provider/TaskProvider";


export const TaskColorSelector = () => {
  const { taskData, handleTaskColorChange, TASK_COLORS } = useContext(TaskContext)!;
  const selectedColor = taskData.task.color
  return (
    <View className="mt-4">
      <Text className="text-gray-50 font-pmedium text-[18px]">What Color?</Text>
      <View className="flex-row justify-around mt-2 bg-secondary-200 px-2 py-4 rounded-md">
        {TASK_COLORS.map((color) => (
          <TouchableOpacity
            key={color}
            onPress={() => handleTaskColorChange(color)}
            className="w-[30px] h-[30px] items-center justify-center rounded-full border"
            style={{
              borderColor: color,
              borderWidth: selectedColor === color ? 2 : 0,
            }}
          >
            <View className="w-[24px] h-[24px] rounded-full" style={{ backgroundColor: color, borderWidth: color == selectedColor ? 4 : 0, borderColor: color == selectedColor ? '#363641' : color }}>

            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
};
