import { Text, TouchableOpacity, View } from "react-native";

type TaskRepeatSelectorProps = {
  selected: string;
  options: string[];
  onSelect: (option: string) => void;
};

export const TaskRepeatSelector = ({ selected, options, onSelect }: TaskRepeatSelectorProps) => (
  <View className="mt-4 mb-5">
    <Text className="text-gray-50 font-pmedium text-[18px]">How Often?</Text>
    <View className="flex-row p-2 rounded-md mt-2 bg-secondary-200 justify-evenly">
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          onPress={() => onSelect(option)}
          style={{
            backgroundColor: selected === option ? "#FF9C01" : "transparent",
          }}
          className="flex-1 mx-1 justify-center items-center rounded-md h-[50px]"
        >
          <Text
            style={{ color: selected === option ? "#161622" : "#CDCDE0" }}
            className="font-pbold text-[18px] capitalize"
          >
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);
