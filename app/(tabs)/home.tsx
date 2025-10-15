import { useCallback, useContext, useEffect, useState } from 'react'
import { Dimensions, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DateSelector } from '../../components/calendar/DateSelector'
import TaskCard from '../../components/TaskCard'
import Task from '../../interface/Task'
import { GlobalContext } from '../../provider/GlobalProvider'

import { Redirect, router } from "expo-router"
import GapCard from "../../components/TaskGap"
import TaskActionModal from "../../components/tasks/TaskActionModel"
import { useTaskManager } from "../../TaskManager"
import isTodayOrFuture from "../../utils/isTodayOrFuture"
import { getIntermediateGap } from "../../utils/timeUtils"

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
  const handleOpenTask = useCallback((item: Task) => {
    setSelectedTask(item);
  }, []);
  const handleToggleDone = useCallback(async (task: Task) => {
    if (user) {
      await toggleTask(task.id, new Date(), !task.isDone)
      setRefetchTrigger((prev) => prev + 1);
    }
  }, [])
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
            <TaskCard selectedDate={selectedDate} task={item} onToggleDone={handleToggleDone} onOpenModal={handleOpenTask} />

            {(getIntermediateGap(filteredTasks, index) !== 0 && isTodayOrFuture(selectedDate)) && (
              <GapCard gap={getIntermediateGap(filteredTasks, index)} index={index} />
            )}
          </View>
        ))}
      </ScrollView>

      <TaskActionModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onEdit={handleEditNavigation}
        onDelete={handleTaskDelete}
      />
    </SafeAreaView >
  )
}

export default Home
