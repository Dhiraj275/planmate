import { Colors } from '../constants/Colors';
import React, { Dispatch, SetStateAction } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native';
const taskSortFilters = [
    "all",
    "high priority",        // low, medium, high
    "pending",
    "work", "personal", "study", "health"
];
export default function FilterTags({ selectedTag, setSelectedTag }: { selectedTag: string, setSelectedTag: Dispatch<SetStateAction<string>> }) {
    var isActive = (item: string) => {
        return (item == selectedTag)
    }
    return (
        <View className='bg-secondary h-[60px] z-[9]'>
            <ScrollView contentContainerStyle={{ alignItems: 'center', height: 60, }} horizontal showsHorizontalScrollIndicator scrollEnabled={true} contentContainerClassName='gap-x-2'>
                {
                    taskSortFilters.map((item, index) => (
                        <TouchableOpacity
                            activeOpacity={0.9}
                            style={{ backgroundColor: isActive(item) ? Colors.primary : Colors.secondaryLight }}
                            key={index}
                            className='rounded-full px-4 py-1 border-2 border-[#232533]'
                            onPress={() => setSelectedTag(item)}
                        >
                            <Text style={{ color: isActive(item) ? Colors.secondary : '#a2a2a2' }} className='font-pmedium capitalize'>{item}</Text>
                        </TouchableOpacity>
                    ))
                }
            </ScrollView>
        </View>
    )
}
