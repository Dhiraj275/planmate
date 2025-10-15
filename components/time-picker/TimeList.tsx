import { Dispatch, memo, SetStateAction, useEffect, useMemo, useRef } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, Platform, ScrollView, Text, View } from "react-native";
import timeArray from "../../utils/timeArray";

const ITEM_HEIGHT = 50;
const getTimeArray = (): string[] => {
    let currentHour = 1;
    let currentMinutes = 0;
    const timeArray: string[] = [];
    for (let i = 0; i < 12 * 12 * 2; i++) {
        var meridian = "PM"
        if (currentHour > 12) {
            meridian = "PM"
            currentHour -= 12;
        }
        else {
            meridian = "AM"
        }
        timeArray.push(`${currentHour}:${String(currentMinutes).padStart(2, '0')} ${meridian}`);
        currentMinutes += 5;
        if (currentMinutes === 60) {
            currentMinutes = 0;
            currentHour++;
        }
    }
    return timeArray;
};

const TimeList = ({ setSelectedTime, defaultValue }: { setSelectedTime: Dispatch<SetStateAction<string>>, defaultValue: string }) => {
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
        const targetTime = defaultValue; // 🕕 the time you want to scroll to
        const targetIndex = timeSliderArray.findIndex(t => t === targetTime) - 2;

        // Fallback if the time doesn't exist
        const scrollIndex = targetIndex !== -1 ? targetIndex : 0;
        const scrollOffset = scrollIndex * ITEM_HEIGHT;

        scrollRef.current?.scrollTo({ y: scrollOffset, animated: false });

        const initialTime = timeSliderArray[scrollIndex];
        setSelectedTime(initialTime);

        // Notify parent once on mount
        const time = new Date();
        const [hour, minutes] = initialTime.split(" ")[0].split(":").map(Number);
        time.setHours(hour);
        time.setMinutes(minutes);
    }, [defaultValue]);
    return (
        <ScrollView
            nestedScrollEnabled
            snapToAlignment={Platform.OS !== "ios" ? "start" : "center"}
            ref={scrollRef}
            onScroll={handleMove}
            showsVerticalScrollIndicator={false}
            decelerationRate="normal"
            pagingEnabled={Platform.OS !== "ios"}
            style={{ height: ITEM_HEIGHT * 5 }}
            className="w-full"
            snapToInterval={Platform.OS === 'ios' ? ITEM_HEIGHT : 0}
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

export default memo(TimeList);
