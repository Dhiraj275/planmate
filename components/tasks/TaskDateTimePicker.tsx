import { FontAwesome5 } from "@expo/vector-icons";
import { lazy, Suspense, useContext, useState } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import { DateData } from "react-native-calendars";
import { TaskContext } from "../../provider/TaskProvider";
import DatePicker from "../date-picker";
import TimePickerLoader from "../time-picker/TimePickerLoader";
const TimePicker = lazy(() => import('../time-picker'))
export const TaskDateTimePicker = () => {
  const { date, taskData, handleDateChange, duration, handleTimeChange } = useContext(TaskContext)!;
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(taskData.task.startDateTime && taskData.task.startDateTime));
  const toggleCalenderOpen = () => {
    setCalendarOpen(!calendarOpen);
  }
  const handleDateSelect = (date: DateData) => {
    setSelectedDate(new Date(date.timestamp))
  }

  const handleConfirm = () => {
    handleDateChange(selectedDate)
    toggleCalenderOpen()
  }
  const handleCancel = () => {
    setSelectedDate(date.date)
    toggleCalenderOpen()
  }
  const getCurrentTime = () => {
  var hour = selectedDate.getHours()
    var min = selectedDate.getMinutes()
    var meridian = hour > 12 ? "PM" : "AM"
    min = Math.ceil(min / 5) * 5;
    var minString = String(min).padStart(2, "0");
    hour = hour > 12 ? hour - 12 : hour;
    return `${hour}:${minString} ${meridian}`
  }
  return (<View className="mt-4">
    <Text className="text-gray-50 font-pmedium text-[18px]">When?</Text>

    <View className="flex-col">
      <Suspense fallback={<TimePickerLoader accent={taskData.task.color} duration={duration.duration} handleTimeChange={handleTimeChange} />}>
        <TimePicker defaultValue={getCurrentTime()} accent={taskData.task.color} duration={duration.duration} handleTimeChange={handleTimeChange} />
      </Suspense>
    </View>

    <TouchableOpacity onPress={toggleCalenderOpen} activeOpacity={0.9} className="flex-row items-center justify-center gap-x-4 mt-4">
      <FontAwesome5 name="calendar" size={20} color={taskData.task.color} />
      <Text style={{ color: taskData.task.color }} className="text-[18px] font-semibold">{`${String(date.date.getDate()).padStart(2, "0")}/${String(date.date.getMonth() + 1).padStart(2, "0")}/${String(date.date.getFullYear())}`}</Text>
    </TouchableOpacity>
    <Modal
      animationType="none"
      visible={calendarOpen}
      transparent
      className="flex-1 justify-center items-center relative"
    >
      <TouchableOpacity onPress={toggleCalenderOpen}  activeOpacity={1} className="flex-1 justify-center px-10" style={{backgroundColor: "#0009"}}>
        <TouchableOpacity activeOpacity={1} onPress={() => { }} >
          <View className="bg-secondary rounded-lg py-2 h-[420px]">
            <DatePicker date={selectedDate} handleDateChange={handleDateSelect} accent={taskData.task.color} />
            <View className="flex-row justify-end gap-x-[10px] mt-2 mb-2 absolute bottom-0 right-0">
              <TouchableOpacity className="p-4" activeOpacity={0.8} onPress={handleCancel}>
                <Text className="text-white/50 font-pregular text-[18px]">
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="p-4" activeOpacity={0.8} onPress={handleConfirm}>
                <Text style={{ color: taskData.task.color }} className="font-psemibold text-[18px]">
                  OK
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  </View>
  )
};
