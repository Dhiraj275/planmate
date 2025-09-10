import React, { useContext, useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ScrollView } from "react-native";
import fetchToDo from "../../utils/fetchToDo";
import Task from "../../interface/Task";
import { GlobalContext } from "../../provider/GlobalProvider";
import fetchTasks from "../../utils/fetchTasks";
import { SafeAreaView } from "react-native-safe-area-context";
import { getTimeGap, parseStartTime } from "../../utils/timeUtils";
import { Ionicons } from "@expo/vector-icons"
import ToDoItem from "../../components/ToDo/ToDoItem";
import { database } from "../../firebase/firebase";
import { ref, set } from "firebase/database";
import toggleIsDone from "../../utils/toggleIsDone";
const ToDo = () => {
  const { user } = useContext(GlobalContext)!;
  const [pendingTask, setPendingTask] = useState<Task[]>([]);
  const [completedTask, setCompletedTask] = useState<Task[]>([]);
  useEffect(() => {
    if (!user) return;

    // start listening
    const unsubscribe = fetchToDo(user.uid, (fetchedTasks) => {
      console.log('render')
      const notDoneTask = fetchedTasks.filter((item) => !item.isDone)
      const doneTask = fetchedTasks.filter((item) => item.isDone)
      setPendingTask(notDoneTask);
      setCompletedTask(doneTask);
    });

    // cleanup listener
    return () => unsubscribe();
  }, [user]);
  const handleToggleDone = (task: Task) => {
    if (user) {
      toggleIsDone(task, user?.uid);
    }
  }
  return (
    <SafeAreaView className="bg-secondary flex-1 px-4">
      <Text className="mt-5 text-gray-100 font-pbold text-xl">
        To Do List
      </Text>
      <ScrollView style={{ flex: 1 }}>
        <View className="gap-y-4 mt-5">
          {
            pendingTask.map((task, index) =>
              <ToDoItem
                key={index}
                task={task}
                onToggleDone={handleToggleDone}
              />)
          }
        </View>
        {
          completedTask.length !== 0 &&
          <>
            <Text className="mt-5 text-gray-200 font-pbold text-xl">
              Completed
            </Text>
            <View className="gap-y-4 mt-5">
              {
                completedTask.map((task, index) =>
                  <ToDoItem
                    key={index}
                    task={task}
                    onToggleDone={handleToggleDone}
                  />)
              }
            </View>
          </>
        }
      </ScrollView>
    </SafeAreaView>
  );
};

export default ToDo;
