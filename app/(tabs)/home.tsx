import { MaterialIcons } from "@expo/vector-icons"
import { useContext, useEffect, useState } from 'react'
import { Dimensions, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DateSelector } from '../../components/calendar/DateSelector'
import TaskCard from '../../components/TaskCard'
import Task from '../../interface/Task'
import { GlobalContext } from '../../provider/GlobalProvider'
import fetchTasks from '../../utils/fetchTasks'
import { getIntermediateGap, getTimeGap, parseDate, parseStartTime } from "../../utils/timeUtils"
import { router } from "expo-router"
import toggleIsDone from "../../utils/toggleIsDone"
import { colorScheme } from "nativewind"

const HEIGHT: number = Dimensions.get("screen").height;


const days = [{ date: 1, day: 'Mon' }, { date: 2, day: 'Tue' }, { date: 3, day: 'Wed' }, { date: 4, day: 'Thu' }, { date: 5, day: 'Fri' }, { date: 6, day: 'Sat' }, { date: 7, day: 'Sun' }]
const Home = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filteredTasks, setFilterTasks] = useState<Task[] | null>()
  const [selectedTask, setSelectedTask] = useState<Task | null>();
  // const [selectedTag, setSelectedTag] = useState("all");
  const { user } = useContext(GlobalContext)!;
  useEffect(() => {
    if (!user?.uid) return;
    const unsubscribe = fetchTasks(user.uid, selectedDate.getTime(), (filteredTasks) => {
      setFilterTasks(filteredTasks);
    });

    return () => unsubscribe();
  }, [user?.uid, selectedDate]);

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
  const handleToggleDone = (task: Task) => {
    if (user) {
      toggleIsDone(task, user?.uid);
    }
  }
  return (
    <SafeAreaView className="bg-secondary px-4">

      <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
      {/* <FilterTags selectedTag={selectedTag} setSelectedTag={setSelectedTag} /> */}
      <ScrollView contentContainerClassName='gap-y-4' style={{ height: HEIGHT - 252 }}>
        {filteredTasks?.map((item, index) => (
          <View className="gap-y-4" key={item.id}>
            <TaskCard task={item} onToggleDone={handleToggleDone} onOpenModal={() => { setSelectedTask(item) }} />

            {getIntermediateGap(filteredTasks, index) !== 0 && (
              <View>
                <Text className="text-white font-pbold text-xl">
                  Gap: {getIntermediateGap(filteredTasks, index)}
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      {
        selectedTask &&
        <Modal onRequestClose={() => setSelectedTask(null)} visible={Boolean(filteredTasks)} transparent animationType="fade">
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
                    <TouchableOpacity activeOpacity={.8} className='flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl'>
                      <MaterialIcons name="delete-outline" size={22} color={'#FF9C01'} />
                      <Text className='text-primary text-sm mt-1 font-pregular'>Delete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={.8} onPress={handleEditNavigation} className='flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl'>
                      <MaterialIcons name="edit" size={22} color={'#FF9C01'} />
                      <Text className='text-primary text-sm mt-1 font-pregular'>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={.8} className='flex-1 bg-secondary-200 justify-center items-center h-[80px] rounded-xl'>
                      <MaterialIcons name="check-circle-outline" size={22} color="#FF9C01" />
                      <Text className='text-primary text-sm mt-1 font-pregular'>Complete</Text>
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
