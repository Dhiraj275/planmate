import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useContext, useEffect, useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ToDoItem from "../../components/ToDo/ToDoItem";
import Task from "../../interface/Task";
import { GlobalContext } from "../../provider/GlobalProvider";
import fetchToDo from "../../utils/fetchToDo";
import toggleIsDone from "../../utils/toggleIsDone";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { getTimeGap, parseDate, parseStartTime } from "../../utils/timeUtils";
import { Redirect, router } from "expo-router";
import { useTaskManager } from "../../TaskManager";

const ToDo = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>();
  const { user, setRefetchTrigger, } = useContext(GlobalContext)!;
  const [pendingTask, setPendingTask] = useState<Task[]>([]);
  const [completedTask, setCompletedTask] = useState<Task[]>([]);
  if (!user) return <Redirect href={"index"} />
  const { deleteTask } = useTaskManager(user.uid)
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
      setRefetchTrigger(prev => prev + 1)
    }
  }
  const handleTaskDelete = async () => {
    if (selectedTask) {
      await deleteTask(selectedTask.id);
      setSelectedTask(null)
      setRefetchTrigger(prev => prev + 1)
    }
  }
  const handleEditNavigation = () => {
    router.push(
      {
        pathname: 'edit-task',
        params: {
          task: JSON.stringify(selectedTask)
        }
      }
    )
    setSelectedTask(null);
  }
  if (!pendingTask.length && !completedTask.length) {
    return (
      <SafeAreaView className="bg-secondary flex-1 px-4">
        <Text className="mt-5 text-gray-100 font-pbold text-xl">
          To Do List
        </Text>
        <View className="flex-1 justify-center items-center">
          <View>
            <View className="items-center">
              <FontAwesome name="inbox" size={80} color="#FF9C01" />
              <Text className="text-gray-100 text-2xl font-psemibold text-center mt-4">A fresh start awaits!</Text>
              <Text className="text-gray-200 text-md text-center mt-2">Your list is clear — the perfect time to create something amazing today.</Text>
              <TouchableOpacity onPress={() => router.push('create')} className="flex-row items-center gap-x-2 bg-secondary-200 py-3 px-8 mt-6 rounded-md">
                <Ionicons name="add-circle-sharp" size={24} color="#FF9C01" /><Text className="text-primary text-xl font-psemibold">Add Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    )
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
                onOpenModal={() => setSelectedTask(task)}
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
                    onOpenModal={() => setSelectedTask(task)}
                    key={index}
                    task={task}
                    onToggleDone={handleToggleDone}
                  />)
              }
            </View>
          </>
        }
      </ScrollView>
      {
        selectedTask &&
        <Modal onRequestClose={() => setSelectedTask(null)} visible={Boolean(selectedTask)} transparent animationType="fade">
          <TouchableOpacity onPress={() => { setSelectedTask(null) }} className='flex-1 bg-black/60 justify-end' activeOpacity={1}>
            <TouchableOpacity activeOpacity={1} onPress={() => {/*do nothing*/ }}>
              <View className='bg-secondary p-5 rounded-xl'>
                <View>
                  <Text className='text-gray-300 font-pmedium'>
                    {parseStartTime(selectedTask.startDateTime)}
                    {
                      getTimeGap(selectedTask.startDateTime, selectedTask.endDateTime).length != 0 && ` - ${parseStartTime(selectedTask.endDateTime)}`
                    }
                    {
                      getTimeGap(selectedTask.startDateTime, selectedTask.endDateTime).length != 0 && ` (${getTimeGap(selectedTask.startDateTime, selectedTask.endDateTime)})`
                    }
                  </Text>
                  <Text className='text-gray-100 mt-1 text-2xl font-pbold'>{selectedTask?.title}</Text>
                  <View className='flex-row gap-x-4 my-4'>
                    <TouchableOpacity activeOpacity={.8} onPress={handleTaskDelete} className='flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl'>
                      <MaterialIcons name="delete-outline" size={22} color={'#FF9C01'} />
                      <Text className='text-primary text-sm mt-1 font-pregular'>Delete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={.8} onPress={handleEditNavigation} className='flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl'>
                      <MaterialIcons name="edit" size={22} color={'#FF9C01'} />
                      <Text className='text-primary text-sm mt-1 font-pregular'>Edit</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      }
    </SafeAreaView>
  );
};

export default ToDo;
