import { useState } from "react";
import { ScrollView } from "react-native";

import { View } from "react-native";
import { TaskButton } from "../../components/tasks/TaskButton";
import { TaskColorSelector } from "../../components/tasks/TaskColorSelector";
import { TaskDateTimePicker } from "../../components/tasks/TaskDateTimePicker";
import { TaskDurationSelector } from "../../components/tasks/TaskDurationSelector";
import { TaskHeader } from "../../components/tasks/TaskHeader";
import { TaskInput } from "../../components/tasks/TaskInput";
import { TaskRepeatSelector } from "../../components/tasks/TaskRepeatSelector";
import TaskProvider from "../../provider/TaskProvider";


export default function CreateTask() {
  return (
    <TaskProvider>
      <View className="flex-1">
        <TaskHeader title="New" />
        <View className="bg-secondary flex-1 px-4 pb-[50px]" >
          <ScrollView nestedScrollEnabled className="pt-[10px]">
            <TaskInput />
            <TaskDateTimePicker />
            <TaskDurationSelector />
            <TaskColorSelector/>
            <TaskRepeatSelector/>
          </ScrollView>
          <TaskButton text="Continue" />
        </View>
      </View>
    </TaskProvider>
  );
}
