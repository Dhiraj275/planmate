import { MaterialIcons } from "@expo/vector-icons"
import { useContext, useEffect, useState } from 'react'
import { Dimensions, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DateSelector } from '../../components/calendar/DateSelector'
import TaskCard from '../../components/TaskCard'
import Task from '../../interface/Task'
import { GlobalContext } from '../../provider/GlobalProvider'

import { Redirect, router } from "expo-router"
import GapCard from "../../components/TaskGap"
import { useTaskManager } from "../../TaskManager"
import isTodayOrFuture from "../../utils/isTodayOrFuture"
import { getIntermediateGap, getTimeGap, parseDate, parseStartTime } from "../../utils/timeUtils"

const HEIGHT: number = Dimensions.get("screen").height;



const Home = () => {
  const { user, refetchTrigger, setRefetchTrigger } = useContext(GlobalContext)!;
  if (!user) return <Redirect href={'index'} />;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filteredTasks, setFilterTasks] = useState<Task[] | null>()
  const [selectedTask, setSelectedTask] = useState<Task | null>();
  const { fetchTaskForDate, toggleTask, deleteTask } = useTaskManager(user.uid);
  useEffect(() => {
    if (!user?.uid) return;
    const load = async () => {
      const tasks = await fetchTaskForDate(selectedDate);
      setFilterTasks(tasks)

    }
    load();
  }, [selectedDate, refetchTrigger]);
  // load();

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
  const handleToggleDone = async (task: Task) => {
    if (user) {
      await toggleTask(task.id, new Date(), !task.isDone)
      setRefetchTrigger((prev) => prev + 1);
    }
  }
  const handleTaskDelete = async () => {
    if (selectedTask) {
      await deleteTask(selectedTask.id);
      setSelectedTask(null)
      setRefetchTrigger(prev => prev + 1)
    }
  }
  return (
    <SafeAreaView className="bg-secondary px-4">

      <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
      {/* <FilterTags selectedTag={selectedTag} setSelectedTag={setSelectedTag} /> */}
      <ScrollView contentContainerClassName='gap-y-4' style={{ height: HEIGHT - 252 }}>
        {filteredTasks?.map((item, index) => (
          <View className="gap-y-4" key={item.id}>
            <TaskCard selectedDate={selectedDate} task={item} onToggleDone={handleToggleDone} onOpenModal={() => { setSelectedTask(item) }} />

            {(getIntermediateGap(filteredTasks, index) !== 0 && isTodayOrFuture(selectedDate)) && (
              <GapCard gap={getIntermediateGap(filteredTasks, index)} index={index} />
            )}
          </View>
        ))}
      </ScrollView>
      {
        selectedTask &&
        <Modal onRequestClose={() => setSelectedTask(null)} visible={Boolean(selectedTask)} transparent animationType="fade">
          <TouchableOpacity onPress={() => { setSelectedTask(null) }} className='flex-1 bg-black/60 justify-end' activeOpacity={1}>
            <TouchableOpacity activeOpacity={1} onPress={() => {/*do nothing*/ }}>
              <View className='bg-secondary p-5 rounded-xl'>
                <View>
                  <Text className='text-gray-300 font-pmedium'>
                    {parseDate(selectedDate)}, {' '}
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
    </SafeAreaView >
  )
}

export default Home
