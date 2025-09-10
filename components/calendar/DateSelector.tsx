import { useState } from "react";
import { Colors } from "../../constants/Colors";
import { Modal, Platform, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
interface DateSelectorProps {
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
}

export function DateSelector({ selectedDate, onDateSelect }: DateSelectorProps) {
    const [showPicker, setShowPicker] = useState(false);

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
    const onChange = (_: any, date?: Date) => {
        setShowPicker(false);
        if (date) onDateSelect(date);
    };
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

                    {/* iOS custom modal picker */}
                    {Platform.OS === "ios" && (
                        <Modal visible={showPicker} transparent animationType="slide" onRequestClose={() => setShowPicker(false)}>
                            <TouchableOpacity activeOpacity={1} onPress={() => setShowPicker(false)} className="flex-1 justify-end bg-black/60">
                                <TouchableOpacity onPress={() => { }} activeOpacity={1} className="bg-secondary p-4 rounded-t-lg">
                                    <TouchableOpacity
                                        className="self-end mb-2"
                                        onPress={() => setShowPicker(false)}
                                    >
                                        <Text className="text-[#FF9C01] font-pmedium text-lg">Done</Text>
                                    </TouchableOpacity>
                                    <View className="justify-center items-center">
                                        <DateTimePicker
                                            value={selectedDate}
                                            mode="date"
                                            accentColor="#FF9C01"
                                            display="inline"
                                            onChange={onChange}
                                            style={{ backgroundColor: "#161622" }}
                                        />
                                    </View>
                                </TouchableOpacity>
                            </TouchableOpacity>
                        </Modal>
                    )}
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
        </View>
    );
}