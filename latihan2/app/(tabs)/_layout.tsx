import { colors } from "@/utils/colors";
import { Feather } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { Dimensions, Animated } from "react-native";
import { useNavbarStore } from "@/store/useNavbarStore";

export default function TabsLayout() {
  const { width, height } = Dimensions.get("window");
  const buttonSize = width * 0.18;

  const visible = useNavbarStore((s) => s.showTabBar);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.active,
        tabBarInactiveTintColor: colors.inactive,

        tabBarStyle: {
          backgroundColor: colors.background,
          paddingTop: height * 0.01,
          marginHorizontal: width * 0.05,
          bottom: visible ? height * 0.04 : -120,
          borderRadius: buttonSize / 4,
          position: "absolute",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="notif"
        options={{
          title: "",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="notifications" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="create"
        options={{
          title: "",
          tabBarIcon: () => (
            <Feather name="plus" size={30} color="black" />
          ),
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          title: "",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbox" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}