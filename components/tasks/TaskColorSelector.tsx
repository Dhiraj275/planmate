import { Text, TouchableOpacity, View } from "react-native";

type TaskColorSelectorProps = {
  colors: string[];
  selected: string;
  onSelect: (color: string) => void;
};

export const TaskColorSelector = ({ colors, selected, onSelect }: TaskColorSelectorProps) => (
  <View className="mt-4">
    <Text className="text-gray-50 font-pmedium text-[18px]">What Color?</Text>
    <View className="flex-row justify-between mt-2">
      {colors.map((color) => (
        <TouchableOpacity
          key={color}
          onPress={() => onSelect(color)}
          className="w-[25px] h-[25px] rounded-full border"
          style={{
            backgroundColor: color,
            borderColor: selected === color ? "white" : "transparent",
            borderWidth: selected === color ? 2 : 1,
          }}
        />
      ))}
    </View>
  </View>
);
