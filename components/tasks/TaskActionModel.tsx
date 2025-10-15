import { MaterialIcons } from "@expo/vector-icons"
import { memo } from 'react'
import { Modal, Text, TouchableOpacity, View } from 'react-native'
import Task from '../../interface/Task'

import { getTimeGap, parseDate, parseStartTime } from "../../utils/timeUtils"
const TaskActionModal = memo(({ task, onClose, onEdit, onDelete }: {
    task: Task | null | undefined;
    onClose: () => void;
    onEdit: () => void;
    onDelete: () => void;
}) => {
    if (!task) return null;

    return (
        <Modal
            visible={!!task}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                onPress={onClose}
                className="flex-1 justify-end"
                style={{backgroundColor:"#0009"}}
                activeOpacity={1}
            >
                <TouchableOpacity activeOpacity={1}>
                    <View className="bg-secondary p-5 rounded-xl">
                        <Text className="text-gray-300 font-pmedium">
                            {parseDate(new Date(task.startDateTime))},{" "}
                            {parseStartTime(task.startDateTime)}
                            {getTimeGap(task.startDateTime, task.endDateTime).length !== 0 &&
                                ` - ${parseStartTime(task.endDateTime)}`}
                            {getTimeGap(task.startDateTime, task.endDateTime).length !== 0 &&
                                ` (${getTimeGap(task.startDateTime, task.endDateTime)})`}
                        </Text>
                        <Text className="text-gray-100 mt-1 text-2xl font-pbold">
                            {task.title}
                        </Text>

                        <View className="flex-row gap-x-4 my-4">
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={onDelete}
                                className="flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl"
                            >
                                <MaterialIcons name="delete-outline" size={22} color={"#FF9C01"} />
                                <Text className="text-primary text-sm mt-1 font-pregular">Delete</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={onEdit}
                                className="flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl"
                            >
                                <MaterialIcons name="edit" size={22} color={"#FF9C01"} />
                                <Text className="text-primary text-sm mt-1 font-pregular">Edit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
});
export default TaskActionModal;