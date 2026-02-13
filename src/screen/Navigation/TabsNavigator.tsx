import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";

import HomeScreen from "../HomeScreen/HomeScreen";
import TarefasScreen from "../HomeScreen/Tasks/TaskScreen";
import { MoodSection } from "../HomeScreen/MoodSection/MoodSection";
import { styles } from "./style";
import ProgressScreen from "../Progress/ProgressScreen";

const Tab = createBottomTabNavigator();

function MyTabBar({ state, descriptors, navigation }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const [tabWidth, setTabWidth] = useState(0);

  useEffect(() => {
    if (!tabWidth) return;
    Animated.spring(translateX, {
      toValue: tabWidth * state.index,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [state.index, tabWidth]);

  const onLayout = (e: any) => {
    const width = e.nativeEvent.layout.width;
    setTabWidth(width / state.routes.length);
  };

  return (
    <View style={styles.tabBarContainer} onLayout={onLayout}>
      {tabWidth > 0 && (
        <Animated.View
          style={[
            styles.slider,
            {
              width: tabWidth - 16,
              transform: [{ translateX }],
            },
          ]}
        />
      )}

      <View style={styles.tabsRow}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const iconName = (() => {
            switch (route.name) {
              case "Home":
                return isFocused ? "home" : "home-outline";
              case "Tasks":
                return isFocused ? "checkmark-done" : "checkmark-done-outline";
              case "Humor":
                return isFocused ? "happy" : "happy-outline";
              case "Progress":
                return isFocused ? "star" : "star-outline";
              default:
                return "ellipse";
            }
          })();

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.9}
            >
              <Ionicons
                name={iconName as any}
                size={24}
                color={isFocused ? "#E5E7EB" : "#64748B"}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isFocused ? "#E5E7EB" : "#64748B" },
                ]}
              >
                {label as string}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <MyTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tasks" component={TarefasScreen} />
      <Tab.Screen name="Humor" component={MoodSection} />
      <Tab.Screen name="Progress" component={ProgressScreen} />

    </Tab.Navigator>
  );
}