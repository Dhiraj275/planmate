import { Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { goBack } from "expo-router/build/global-state/routing";

type TaskHeaderProps = {
  title: string;
};

export const TaskHeader = ({ title }: TaskHeaderProps) => (
  <View className="flex-row items-center py-2 gap-x-4">
    <Ionicons
      name="arrow-back"
      size={22}
      color="#FF9C01"
      onPress={() => goBack()}
    />
    <Text className="text-gray-50 font-bold text-2xl">
      {title} <Text className="text-primary">Task</Text>
    </Text>
  </View>
);
