import React, { useMemo } from 'react';
import { View, Text } from 'react-native';

const TimeRenderer = ({ timeSliderArray, ITEM_HEIGHT }: { timeSliderArray: string[], ITEM_HEIGHT: number }) => {
    const items = useMemo(() => (
        timeSliderArray.map((item, key) => (
            <View
                key={key}
                style={{ height: ITEM_HEIGHT, justifyContent: "center", alignItems: "center" }}
            >
                <Text className="text-gray-300 leading-[22px] text-[18px]">{item}</Text>
            </View>
        ))
    ), [timeSliderArray]);

    return <>{items}</>;
};

export default TimeRenderer