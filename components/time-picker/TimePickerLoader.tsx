import { memo, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Dispatch, SetStateAction, useMemo, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView } from "react-native";
const timeArray = ["6:00 PM", "6:05 PM", "6:10 PM", "6:15 PM", "6:20 PM", "6:25 PM", "6:30 PM", "6:35 PM", "6:40 PM", "6:45 PM", "6:50 PM", "6:55 PM", "7:00 PM", "7:05 PM", "7:10 PM", "7:15 PM", "7:20 PM", "7:25 PM", "7:30 PM", "7:35 PM", "7:40 PM", "7:45 PM", "7:50 PM", "7:55 PM"];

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
}
const TimePickerLoader = ({ duration = 1, accent = "#FF9C01", handleTimeChange }: TimePickerProps) => {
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
            <TimeList setSelectedTime={setSelectedTime} />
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

const TimeList = ({ setSelectedTime }: { setSelectedTime: Dispatch<SetStateAction<string>> }) => {
    const timeSliderArray = useMemo(() => timeArray, []);
    const scrollRef = useRef<ScrollView>(null);
    const handleMove = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const currentIndex = Math.abs(
            Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT)
        ) + 2;
        const newTime = timeSliderArray[currentIndex];
        setSelectedTime(newTime);

        const time = new Date();
        const [hour, minutes] = newTime.split(" ")[0].split(":").map(Number);
        time.setHours(hour);
        time.setMinutes(minutes);
    };
    useEffect(() => {
        const middleOffset = (timeSliderArray.length * ITEM_HEIGHT) / 2;
        scrollRef.current?.scrollTo({ y: middleOffset, animated: false });

        const currentIndex = Math.abs(Math.round(middleOffset / ITEM_HEIGHT)) + 2;
        const initialTime = timeSliderArray[currentIndex];
        setSelectedTime(initialTime);

        // Notify parent once on mount
        const time = new Date();
        const [hour, minutes] = initialTime.split(" ")[0].split(":").map(Number);
        time.setHours(hour);
        time.setMinutes(minutes);
    }, []);
    return (
        <ScrollView
            nestedScrollEnabled
            snapToAlignment="start"
            ref={scrollRef}
            onScroll={handleMove}
            showsVerticalScrollIndicator={false}
            pagingEnabled
            style={{ height: ITEM_HEIGHT * 5 }}
            className="w-full"
        >
            {timeSliderArray.map((item, key) => (
                <View
                    key={key}
                    style={{ height: ITEM_HEIGHT, justifyContent: "center", alignItems: "center" }}
                >
                    <Text className="text-gray-300 leading-[22px] text-[18px]">{item}</Text>
                </View>
            ))}
        </ScrollView>
    );
};


export default memo(TimePickerLoader);
