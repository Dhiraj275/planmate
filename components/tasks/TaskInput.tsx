import { useContext } from "react";
import { Text, TextInput, View } from "react-native";
import { TaskContext } from "../../provider/TaskProvider";

export const TaskInput = () => {
  const { taskData, handleTextChange, placeholder } = useContext(TaskContext)!;
  return (
    <View>
      <Text className="text-gray-100 font-pmedium text-[18px]">What?</Text>
      <TextInput
        value={taskData.task.title}
        placeholder={placeholder}
        placeholderTextColor="#CDCDE0"
        onChangeText={handleTextChange}
        defaultValue={placeholder}
        className="font-psemibold text-gray-100 text-[16px]"
        style={{
          width: "100%",
          borderBottomColor: taskData.task.color,
          borderBottomWidth: 1,
          lineHeight: 20,
          height: 50,
        }}
      />
    </View>
  )
};
