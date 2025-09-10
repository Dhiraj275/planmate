import { useState, Dispatch, SetStateAction } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DateTimePicker, { AndroidNativeProps, IOSNativeProps } from "@react-native-community/datetimepicker";
import Task from "../interface/Task";
import { signInAnonymously } from "firebase/auth";
import { auth, database } from "../firebase/firebase";
import { push, ref, set } from "firebase/database";
import { router } from "expo-router";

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
      id: null,
      title: "Wake Up",
      repeat: "daily",
    }
    const sleepTask: Task = {
      color: "#A855F7",
      endDateTime: new Date(sleepTime).getTime() + 1 * 60 * 1000,
      startDateTime: new Date(sleepTime).getTime(),
      isDone: false,
      id: null,
      title: "Go to Sleep",
      repeat: "daily",
    }
    signInAnonymously(auth).then((result) => {
      const user = result.user;
      const databaseTaskRef = ref(database, `users/${user.uid}/tasks`);
      push(databaseTaskRef, wakeUpTask);
      push(databaseTaskRef, sleepTask);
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
            value={wakeTime}
            onChange={setWakeTime}
            onContinue={() => setStep(2)}
          />
        );
      case 2:
        return (
          <OnBoardingScreen
            title="When do you usually"
            highlight="Sleep"
            value={sleepTime}
            onChange={setSleepTime}
            onContinue={handleContinue}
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
  value: Date;
  onChange: (date: Date) => void;
  onContinue: () => void;
};

const OnBoardingScreen = ({
  title,
  highlight,
  value,
  onChange,
  onContinue,
}: OnBoardingScreenProps) => {
  return (
    <View className="flex-1 w-full px-4 pt-5 bg-secondary">
      <View className="my-5">
        <Text className="text-4xl text-white font-pbold capitalize leading-[40px]">
          {title} {""}
          <Text className="text-primary">{highlight}</Text>?
        </Text>
      </View>

      <View className="absolute h-[90vh] w-[100vw] top-0 items-center justify-center">
        <DateTimePicker
          value={value}
          mode="time"
          display="spinner"
          themeVariant="dark"
          onChange={(_, selectedDate) => {
            if (selectedDate) onChange(selectedDate);
          }}
        />
      </View>

      <View className="absolute bottom-5 left-4 right-4">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onContinue}
          className="h-[50px] flex-row items-center justify-center rounded-xl bg-primary"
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
