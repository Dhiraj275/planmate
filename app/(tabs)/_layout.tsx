import { Tabs } from 'expo-router'
import { Image, ImageSourcePropType, Text, View } from 'react-native'
import { icons } from "../../constants"
const TabIcon = ({ icon, color, focused, name }: { icon: ImageSourcePropType, color: string, focused: boolean, name: string }) => {
  return (
    <View className="flex-1 w-full items-center content-center">
      <Image
        source={icon}
        tintColor={color}
        resizeMode='contain'
        className="h-6 w-6"
      />
      <Text style={{ color: color }} className="text-xs font-pbold mt-1">
        {name}
      </Text>
    </View>
  )
}

const RootLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FF9C01",
        tabBarInactiveTintColor: "#CDCDE0",
        tabBarStyle: {
          backgroundColor: "#161622",
          height: 80,
          borderTopWidth: 2,
          borderColor: "#232533"
        },
        tabBarItemStyle: {
          paddingVertical: 5
        },
        tabBarIconStyle: {
          flex: 1,
          padding: 0,
          width: "100%",
          justifyContent: 'center'
        },
        tabBarShowLabel: false,
        headerShown: false
      }}
    >
      <Tabs.Screen
        name='home'
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={"Daily Planner"}
              focused={focused}
              color={color}
              icon={icons.calendarIcon}
            />
          )
        }}
      />
      <Tabs.Screen
        name='create'
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={"Create"}
              focused={focused}
              color={color}
              icon={icons.add}
            />
          )
        }}
      />
      <Tabs.Screen
        name='todo'
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon
              name={"To Do"}
              focused={focused}
              color={color}
              icon={icons.todo}
            />
          )
        }}
      />
    </Tabs>
  )
}

export default RootLayout