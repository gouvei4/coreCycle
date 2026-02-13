import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyC3ZDbot2bWkAQ5xprMbw7whbHLX1mBgG0",
  authDomain: "bem-estar-baac0.firebaseapp.com",
  projectId: "bem-estar-baac0",
  storageBucket: "bem-estar-baac0.firebasestorage.app",
  messagingSenderId: "911734404720",
  appId: "1:911734404720:web:42956e7699a7b2867e66b5",
};

const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { app, auth };
