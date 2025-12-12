import { Tabs } from "expo-router";
import {Ionicons} from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
    screenOptions={{
        tabBarActiveTintColor: "yellow",
        tabBarStyle: { backgroundColor: "#25292b" },
        tabBarLabelStyle: { fontSize: 14, color: "#ffffff" },
        headerStyle: { 
            backgroundColor: "#25292b" 
        },
        headerShadowVisible: false,
        headerTintColor: "#ffffff",
        headerTitleStyle: { 
            fontSize: 20 
        },

    }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          headerTitle: "Sticker Smash",
          tabBarIcon: ({focused, color} ) => <Ionicons 
          name={focused ? "home-sharp" : "home-outline"} 
          size={24} color={color} />
         }}
      />
      <Tabs.Screen 
        name="about" 
        options={{ 
            headerTitle: "About Page", 
            tabBarIcon: ({focused, color}) => <Ionicons name={focused ? "information-circle" : "information-circle-outline"} size={24} color={color} />

         }}
              
      />
    
    </Tabs>
  );
}




