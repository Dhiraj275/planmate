import { Ionicons } from "@expo/vector-icons";
import { memo, useEffect, useState } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import { DateData } from "react-native-calendars";
import { Colors } from "../../constants/Colors";
import DatePicker from "../date-picker";
interface DateSelectorProps {
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
}

export const DateSelector = memo(function DateSelector({ selectedDate, onDateSelect }: DateSelectorProps) {
    const [showPicker, setShowPicker] = useState(false);
    const [tempSelectedDate, setTempSelectedDate] = useState<Date>(selectedDate)
    const today = new Date();
    const dates: Date[] = [];
    // Get Sunday (start of week) based on selectedDate
    const firstDay = new Date(selectedDate);
    firstDay.setDate(selectedDate.getDate() - selectedDate.getDay());

    // Push 7 days of the current week
    for (let i = 0; i < 7; i++) {
        const date = new Date(firstDay);
        date.setDate(firstDay.getDate() + i);
        dates.push(date);
    }

    useEffect(() => {
        setTempSelectedDate(selectedDate)
    }, [selectedDate])

    const formatDate = (date: Date) => {
        const day = date.getDate();
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        return { day, dayName };
    };

    const isToday = (date: Date) => {
        return date.toDateString() === today.toDateString();
    };

    const isSelected = (date: Date) => {
        return date.toDateString() === selectedDate.toDateString();
    };
    const month = selectedDate.toLocaleString("default", { month: "long" });
    const year = selectedDate.getFullYear();
    const handleDateChange = (date: DateData) => {
        setTempSelectedDate(new Date(date.timestamp));
    }
    const handleConfirm = () => {
        onDateSelect(tempSelectedDate);
        setShowPicker(false);
    }
    return (
        <View>
            <View className="flex-row justify-between mt-2 mb-4">
                <View className="flex-row">
                    <Text className="text-gray-300 font-psemibold text-xl">{month}</Text>
                    <Text className="text-primary font-pmedium text-xl"> {year}</Text>
                </View>
                <View>
                    {/* Calendar Button */}
                    <TouchableOpacity onPress={() => setShowPicker(true)}>
                        <Ionicons name="calendar-outline" size={28} color="#FF9C01" />
                    </TouchableOpacity>
                    <Modal
                        animationType="none"
                        visible={showPicker}
                        transparent={true}
                        className="flex-1 justify-center items-center relative"
                    >
                        
                        <TouchableOpacity onPress={() => setShowPicker(false)} activeOpacity={1} style={{ backgroundColor: "#0009" }} className="flex-1 justify-center px-10">
                            <TouchableOpacity activeOpacity={1} onPress={() => { }} >
                                <View className="bg-secondary rounded-lg py-2 h-[420px]">
                                    <DatePicker date={tempSelectedDate} handleDateChange={handleDateChange} />
                                    <View className="flex-row justify-end gap-x-[10px] mt-2 mb-2 absolute bottom-0 right-0">
                                        <TouchableOpacity className="p-4" activeOpacity={0.8} onPress={() => { setShowPicker(false); setTempSelectedDate(selectedDate) }}>
                                            <Text className="text-white/50 font-pregular text-[18px]">
                                                Cancel
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity className="p-4" activeOpacity={0.8} onPress={handleConfirm}>
                                            <Text className="text-primary font-psemibold text-[18px]">
                                                OK
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    </Modal>
                </View>
            </View>
            <View className="flex-row justify-between bg-secondary pb-4">
                {dates.map((date, index) => {
                    const { day, dayName } = formatDate(date);
                    return (
                        <TouchableOpacity
                            activeOpacity={0.9}
                            key={index}
                            style={{ backgroundColor: isToday(date) ? Colors.primary : (isSelected(date) ? '#7B7B8B' : Colors.secondary) }}
                            className='items-center justify-center py-2 min-w-[45px] rounded-xl'
                            onPress={() => onDateSelect(date)}
                        >
                            <Text style={{ color: isToday(date) ? Colors.secondary : (isSelected(date) ? '#D0CECE' : "#949494") }}
                                className='font-psemibold text-md'>
                                {dayName}
                            </Text>
                            <Text style={{ color: isToday(date) ? Colors.secondary : Colors.white }} className='font-pbold text-2xl mt-1'>
                                {day}
                            </Text>
                        </TouchableOpacity>

                    );
                })}
            </View>
        </View >
    );
})