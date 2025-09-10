import { Text, TouchableOpacity, View } from "react-native";

type TaskButtonProps = {
    text: string;
    onPress: () => void;
    className?: string;
};

export const TaskButton = ({ text, onPress, className = "" }: TaskButtonProps) => (
    <View style={{ position: "absolute", bottom: 10, width: "100%", left: 14 }}>
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            style={{ backgroundColor: "#FF9C01" }}
            className={`py-2 flex-row items-center justify-center rounded-xl w-full ${className}`}
        >
            <Text className="text-[16px] text-secondary font-pbold">{text}</Text>
        </TouchableOpacity>
    </View>
);
