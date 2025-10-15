import { memo, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import TimeList from './TimeList';

const ITEM_HEIGHT = 50;


const getEndTime = (time: string = "7:00", duration: number) => {
    if (!time.includes(":")) return "";
    let [hour, minutes] = time.split(" ")[0].split(":").map(Number);
    minutes += duration;
    if (minutes > 59) {
        hour += 1;
        minutes -= 60;
    }
    return `${hour}:${String(minutes).padStart(2, '0')} ${time.split(" ")[1]}`;
};

interface TimePickerProps {
    duration?: number,
    accent?: string,
    handleTimeChange: (date: Date) => void;
    defaultValue: string;
}
const TimePicker = ({ duration = 1, accent = "#FF9C01", handleTimeChange, defaultValue }: TimePickerProps) => {
    const [selectedTime, setSelectedTime] = useState<string>("7:50 PM");
    useEffect(() => {
        const date = new Date();
        let [hour, minutes] = selectedTime.split(" ")[0].split(":").map(Number);
        let meridian = selectedTime.split(" ")[1]
        if (meridian == "PM") {
            hour += 12;
        }
        date.setHours(hour, minutes, 0)
        handleTimeChange(date)
    }, [selectedTime])
    return (
        <View className="relative">
            <TimeList defaultValue={defaultValue} setSelectedTime={setSelectedTime} />
            <View
                pointerEvents="none"
                style={{
                    position: 'absolute',
                    top: ITEM_HEIGHT * 2.5,
                    left: '50%',
                    transform: [{ translateX: -220 / 2 }, { translateY: -25 }],
                }}
            >
                <View
                    style={{
                        backgroundColor: accent,
                        width: 220,
                        height: ITEM_HEIGHT,
                        borderRadius: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Text className="text-secondary leading-[22px] text-[18px] font-pbold">
                        {selectedTime}
                        {duration > 1 && ` - ${getEndTime(selectedTime, duration)}`}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default memo(TimePicker);
