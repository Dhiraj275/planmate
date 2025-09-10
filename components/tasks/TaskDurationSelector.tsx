import { Text, TouchableOpacity, View } from "react-native";

type TaskDurationSelectorProps = {
  selected: number;
  options: number[];
  onSelect: (minutes: number) => void;
};

export const TaskDurationSelector = ({ selected, options, onSelect }: TaskDurationSelectorProps) => (
  <View className="mt-4">
    <Text className="text-gray-50 font-pmedium text-[18px]">How Long?</Text>
    <View className="flex-row py-1 rounded-md mt-2 bg-secondary-200 justify-evenly">
      {options.map((minutes) => (
        <TouchableOpacity
          key={minutes}
          onPress={() => onSelect(minutes)}
          style={{
            backgroundColor: selected === minutes ? "#FF9C01" : "transparent",
          }}
          className="justify-center items-center rounded-md w-[55px] h-[55px]"
        >
          <Text
            style={{ color: selected === minutes ? "#161622" : "#CDCDE0" }}
            className="font-pbold text-[18px]"
          >
            {minutes}m
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);
