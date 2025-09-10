import { Text, TextInput, View } from "react-native";

type TaskInputProps = {
  value?: string;
  onChange: (text: string) => void;
  placeholder?: string;
};

export const TaskInput = ({ value = "", onChange, placeholder = "" }: TaskInputProps) => (
  <View>
    <Text className="text-gray-100 font-pmedium text-[18px]">What?</Text>
    <TextInput
      value={value}
      placeholder={placeholder}
      placeholderTextColor="#CDCDE0"
      onChangeText={onChange}
      className="font-psemibold text-gray-100 text-[16px]"
      style={{
        width: "100%",
        borderBottomColor: "#FF9C01",
        borderBottomWidth: 1,
        lineHeight: 20,
        height: 50,
      }}
    />
  </View>
);
