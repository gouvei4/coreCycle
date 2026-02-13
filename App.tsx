import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screen/LoginScreen/LoginScreen";
import RegisterScreen from "./src/screen/Register/RegisterScreen";
import LoadingScreen from "./src/screen/LoadingScreen/LoadingScreen";
import WelcomeScreen from "./src/screen/Welcome/WelcomeScreen";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./src/firebaseConfig";
import TabsNavigator from "./src/screen/Navigation/TabsNavigator";
import MyRants from "./src/screen/MyRants/MyRants";
import LevelsScreen from "./src/screen/Levels/Levels";
import ProgressScreen from "./src/screen/Progress/ProgressScreen";

// Nova navegação inferior

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  MyRants: undefined;
  Levels: undefined;
  Tasks: undefined;
  Progress: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [initializing, setInitializing] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (usr: any) => {
      setUser(usr);
      setInitializing(false);
    });

    return unsub;
  }, []);

  if (showSplash) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="MainTabs" component={TabsNavigator} />
            <Stack.Screen name="MyRants" component={MyRants} />
            <Stack.Screen name="Levels" component={LevelsScreen} />
            <Stack.Screen name="Progress" component={ProgressScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#050816",
    justifyContent: "center",
    alignItems: "center",
  },
});
