import { useState } from "react";

import TaskProvider from "../../provider/TaskProvider";
import { Stack } from "expo-router";



export default function StackLayout() {
    return (
        <TaskProvider>
            <Stack>
                <Stack.Screen name="edit-task" options={{ headerShown: false }} />
            </Stack>
        </TaskProvider>
    );
}
