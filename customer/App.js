// App.js
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import HomeScreen from "./src/screens/HomeScreen";
import UserScreen from "./src/screens/UserScreen";
import SettingScreen from "./src/screens/SettingScreen";
import CustomDrawerContent from "./src/components/CustomDrawerContent";
import RideHistoryScreen from "./src/screens/RideHistoryScreen";
import PaymentScreen from "./src/screens/PaymentScreen";
import SupportScreen from "./src/screens/SupportScreen";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "User") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Setting") {
            iconName = focused ? "settings" : "settings-outline";
          }
          return (
            <Ionicons name={iconName} size={focused ? 26 : 20} color={color} />
          );
        },
        tabBarActiveTintColor: "#50605a",
        tabBarInactiveTintColor: "#81938a",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ebf1ed",
          borderTopColor: "#b9cabe",
          height: 60,
          paddingBottom: 8,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="User" component={UserScreen} />
      <Tab.Screen name="Setting" component={SettingScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            headerShown: false,
            drawerType: "front",
            drawerStyle: {
              width: "80%",
              backgroundColor: "#ebf1ed",
            },
          }}
        >
          <Drawer.Screen name="MainTabs" component={TabNavigator} />
          <Drawer.Screen name="RideHistory" component={RideHistoryScreen} />
          <Drawer.Screen name="Payment" component={PaymentScreen} />
          <Drawer.Screen name="Support" component={SupportScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
