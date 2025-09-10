import { Text, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

type TaskDateTimePickerProps = {
  date: Date;
  onTimeChange: (event: any, selectedDate?: Date) => void;
  onDateChange: (event: any, selectedDate?: Date) => void;
};

export const TaskDateTimePicker = ({ date, onTimeChange, onDateChange }: TaskDateTimePickerProps) => (
  <View className="mt-4">
    <Text className="text-gray-50 font-pmedium text-[18px]">When?</Text>

    <View className="flex-row">
      <DateTimePicker
        value={date}
        mode="time"
        display="spinner"
        textColor="#CDCDE0"
        themeVariant="dark"
        onChange={onTimeChange}
      />
    </View>

    <View className="flex-row justify-center">
      <DateTimePicker
        value={date}
        mode="date"
        display="default"
        accentColor="#CDCDE0"
        textColor="#CDCDE0"
        themeVariant="dark"
        onChange={onDateChange}
      />
    </View>
  </View>
);
