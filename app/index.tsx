import { Redirect, router, SplashScreen } from 'expo-router';
import { useContext } from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../constants';
import { GlobalContext } from '../provider/GlobalProvider';

SplashScreen.preventAutoHideAsync();

export default function Index() {
    const { user, isLoading } = useContext(GlobalContext)!;
    if (isLoading) {
        return (
            <View className="flex-1 items-center justify-center bg-primary">
                <ActivityIndicator />
            </View>
        );
    }
    if (user) {
        SplashScreen.hideAsync();
        return <Redirect href={'home'} />
    }
    SplashScreen.hideAsync();
    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-secondary">
            <View style={{ width: "100%" }}>
                <View className="justify-center items-center px-4 h-[90vh] w-full">
                    <Image
                        source={images.thumbnail}
                        className="max-w-[380px] w-full h-[300px]"
                        resizeMode="contain"
                    />
                    <View className="relative my-5">
                        <Text className="text-3xl text-white font-bold text-center">
                            Plan smarter,{" "} <Text className='text-primary'>Live better</Text>.
                        </Text>
                    </View>
                    <Text className="text-xs text-gray-100 mt-2 text-center">
                        PlanMate helps you stay consistent by turning daily tasks into simple, achievable routines.
                    </Text>
                    <View style={{ position: "absolute", bottom: 0, width: "100%", left: 14 }}>
                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => router.push('get-started')}
                            style={{ backgroundColor: "#FF9C01" }}
                            className="h-[40px] flex-row items-center justify-center rounded-xl w-full"
                        >
                            <Text className="text-[16px] leading-[16px] text-secondary font-pbold">Get Started</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>

    );
}
