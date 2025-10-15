import { router } from "expo-router";
import { signInAnonymously } from "firebase/auth";
import { Dispatch, lazy, SetStateAction, Suspense, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TimePickerLoader from "../components/time-picker/TimePickerLoader";
import { auth } from "../firebase/firebase";
import Task from "../interface/Task";
import { useTaskManager } from "../TaskManager";
const TimePicker = lazy(() => import('../components/time-picker'));
type OnBoardingStepsProps = {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  wakeTime: Date;
  setWakeTime: Dispatch<SetStateAction<Date>>;
  sleepTime: Date;
  setSleepTime: Dispatch<SetStateAction<Date>>;
};

const OnBoardingSteps = ({
  step,
  setStep,
  wakeTime,
  setWakeTime,
  sleepTime,
  setSleepTime,
}: OnBoardingStepsProps) => {
  const handleContinue = () => {
    const wakeUpTask: Task = {
      color: "#3B82F6",
      endDateTime: new Date(wakeTime).getTime() + 1 * 60 * 1000,
      startDateTime: new Date(wakeTime).getTime(),
      isDone: false,
      id: "",
      title: "Wake Up",
      repeat: "daily",
    }
    const sleepTask: Task = {
      color: "#EC4899",
      endDateTime: new Date(sleepTime).getTime() + 1 * 60 * 1000,
      startDateTime: new Date(sleepTime).getTime(),
      isDone: false,
      id: "",
      title: "Go to Sleep",
      repeat: "daily",
    }
    signInAnonymously(auth).then((result) => {
      const user = result.user;
      const taskManager = useTaskManager(user.uid);
      taskManager.createTask(wakeUpTask);
      taskManager.createTask(sleepTask);
      router.replace("home")
    })

  }
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <OnBoardingScreen
            title="When do you usually"
            highlight="Wake up"
            defaultValue={'8:00 AM'}
            onChange={setWakeTime}
            onContinue={() => { setStep(2) }}
          />
        );
      case 2:
        return (
          <OnBoardingScreen
            title="When do you usually"
            highlight="Sleep"
            defaultValue={"10:00 PM"}
            onChange={setSleepTime}
            onContinue={handleContinue}
            accent="#EC4899"
          />
        );
      default:
        return null;
    }
  };

  return renderStep();
};

type OnBoardingScreenProps = {
  title: string;
  highlight: string;
  defaultValue: string;
  onChange: (date: Date) => void;
  onContinue: () => void;
  accent?: string
};

const OnBoardingScreen = ({
  title,
  highlight,
  defaultValue,
  accent = "#FF9C01",
  onChange,
  onContinue,
}: OnBoardingScreenProps) => {
  return (
    <View className="flex-1 w-full px-4 pt-5 bg-secondary">
      <View className="my-5">
        <Text className="text-4xl text-white font-pbold capitalize leading-[40px]">
          {title} {""}
          <Text style={{ color: accent }}>{highlight}</Text>?
        </Text>
      </View>

      <View className="h-[90vh] w-[100vw] absolute top-[50%]">
        <View className="-translate-y-[50%]">
          <Suspense fallback={<TimePickerLoader handleTimeChange={onChange} accent={accent} />}>
            <TimePicker defaultValue={defaultValue} handleTimeChange={onChange} accent={accent} />
          </Suspense>
        </View>
      </View>

      <View className="absolute bottom-5 left-4 right-4">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onContinue}
          className="h-[50px] flex-row items-center justify-center rounded-xl" style={{ backgroundColor: accent }}
        >
          <Text className="text-[16px] text-secondary font-pbold">
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const GetStarted = () => {
  const [step, setStep] = useState(1);
  const [wakeTime, setWakeTime] = useState<Date>(
    new Date(new Date().setHours(8, 0, 0)) // default 8:00 AM
  );
  const [sleepTime, setSleepTime] = useState<Date>(
    new Date(new Date().setHours(22, 0, 0)) // default 10:00 PM
  );

  return (
    <SafeAreaView className="flex-1 relative bg-secondary">
      <OnBoardingSteps
        step={step}
        setStep={setStep}
        wakeTime={wakeTime}
        setWakeTime={setWakeTime}
        sleepTime={sleepTime}
        setSleepTime={setSleepTime}
      />
    </SafeAreaView>
  );
};

export default GetStarted;
