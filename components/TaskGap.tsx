import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';

type GapCardProps = {
    gap: string | number; // e.g. "9h 50m",
    index: number;
};

const motivationalTexts = [
    "You got {gap} till kick off",
    "Plot greatness in {gap}",
    "The grind starts in {gap}",
    "Focus mode: {gap} left",
    "Time to shine in {gap}",
];
function getHeightFromGap(gap: string): number {
    // Example gap: "9h 50m"
    const hoursMatch = gap.match(/(\d+)h/);
    const minutesMatch = gap.match(/(\d+)m/);

    const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
    const minutes = minutesMatch ? parseInt(minutesMatch[1], 10) : 0;

    const totalMinutes = hours * 60 + minutes;

    // Scale: every 30 mins = 10px (tweakable)
    const height = Math.min(100, Math.max(60, Math.floor((totalMinutes / 60) * 5)));

    return height;
}
export default function GapCard({ gap, index }: GapCardProps) {
    const router = useRouter();

    // Pick a random message
    const messageTemplate = motivationalTexts[index % motivationalTexts.length];
    const message = messageTemplate.replace("{gap}", gap.toString());


    return (
        <View
            className="rounded-2xl justify-center items-center"
            style={{ height: getHeightFromGap(gap.toString()) }}
        >
            <View>
                <Text className="text-white font-pmedium text-lg">{message}</Text>
            </View>
            <TouchableOpacity onPress={()=>router.push('create')} className="flex-row items-center gap-x-1 bg-secondary-200 py-1 px-2 mt-4 rounded-md">
                <Ionicons name="add-circle-sharp" size={18} color="#FF9C01" /><Text className="text-primary text-md font-psemibold">Add Task</Text>
            </TouchableOpacity>
        </View>
    );
}
