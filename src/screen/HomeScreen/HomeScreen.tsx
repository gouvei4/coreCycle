"use strict";

import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  Easing,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../../firebaseConfig";
import { signOut } from "firebase/auth";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { styles } from "./style";
import {
  initDB,
  getDailyStatus,
  saveDailyStatus,
  addTaskDone,
  getTotalXp,
} from "../../database/db";
import {
  getGlobalProgress,
  getLevelFromTotalXp,
} from "../../utils/xpSystem";
import { getTodayKey } from "../../utils/date";
import { Task } from "../../utils/tasks";
import { getRandomSupportMessage } from "../../utils/supportMessages";
import { getLevelTitle } from "../../utils/levelTitles";
import { Mood } from "../../utils/soulcare";

import { SideMenu } from "./SideMenu/SideMenu";
import { HighlightCard } from "./HighLightCard/HighlightCard";
import { HomeHeader } from "./HomeHeader/HomeHeader";
import { useIsFocused } from "@react-navigation/native";
import { NoteSection } from "./NoteSection/NoteSection";
import { SupportMessageBox } from "./SupportMessageBox/SupportMessageBox";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const user = auth.currentUser;

  const [dailyXp, setDailyXp] = useState(0);
  const [totalXp, setTotalXp] = useState(0);

  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [loadingDay, setLoadingDay] = useState(true);

  const [note, setNote] = useState("");
  const [supportMessage, setSupportMessage] = useState<string | null>(null);

  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-300)).current;

  const todayKey = getTodayKey();

  const isFocused = useIsFocused();

  const { level, xpIntoLevel, xpForNext, progress } =
    getLevelFromTotalXp(totalXp);

  const xpToNext = Math.max(xpForNext - xpIntoLevel, 0);
  const globalProgress = getGlobalProgress(totalXp);
  const title = getLevelTitle(level);

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.loadingText}>
            Nenhum usuário logado. Voltando para o início...
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.replace("Welcome")}
          >
            <Text style={styles.primaryButtonText}>Ir para o início</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

    useEffect(() => {
    if (!user || !isFocused) return;

    let isMounted = true;

    const load = async () => {
      try {
        await initDB();
        const status = await getDailyStatus(user.uid, todayKey);

        if (!isMounted) return;

        setDailyXp(status.points);
        setSelectedMood(status.mood);
        setCompletedTasks(status.completedTasks);
        setNote(status.note);

        if (status.mood) {
          setSupportMessage(getRandomSupportMessage());
        }

        const xpTotalFromDb = await getTotalXp(user.uid);
        setTotalXp(xpTotalFromDb);
      } catch (error) {
        console.log("Erro ao carregar estado diário/XP:", error);
      } finally {
        if (isMounted) setLoadingDay(false);
      }
    };

    setLoadingDay(true);
    load();

    return () => {
      isMounted = false;
    };
  }, [isFocused, user?.uid, todayKey]);

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 250,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: -300,
      duration: 200,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(() => setMenuVisible(false));
  };

  const handleSelectMood = async (mood: Mood) => {
    if (selectedMood !== null) {
      Alert.alert(
        "Tudo certo ✨",
        "Você já registrou como está se sentindo hoje."
      );
      return;
    }

    const newDailyXp = dailyXp + 20;
    const newTotalXp = totalXp + 20;

    setSelectedMood(mood);
    setDailyXp(newDailyXp);
    setTotalXp(newTotalXp);

    try {
      await saveDailyStatus(user.uid, todayKey, {
        points: newDailyXp,
        mood,
        note,
        completedTasks,
      });

      setSupportMessage(getRandomSupportMessage());
    } catch (error) {
      console.log("Erro ao salvar humor:", error);
      Alert.alert("Erro", "Não consegui salvar seu humor agora.");
    }
  };

  const handleCompleteTask = async (task: Task) => {
    if (completedTasks.includes(task.id)) {
      Alert.alert("Ops", "Você já concluiu essa tarefa hoje.");
      return;
    }

    const newCompletedTasks = [...completedTasks, task.id];
    const newDailyXp = dailyXp + task.pontos;
    const newTotalXp = totalXp + task.pontos;

    setCompletedTasks(newCompletedTasks);
    setDailyXp(newDailyXp);
    setTotalXp(newTotalXp);

    try {
      setSaving(true);

      await addTaskDone(
        user.uid,
        todayKey,
        task.id,
        task.titulo,
        task.pontos
      );

      await saveDailyStatus(user.uid, todayKey, {
        points: newDailyXp,
        mood: selectedMood,
        note,
        completedTasks: newCompletedTasks,
      });
    } catch (error) {
      console.log("Erro ao salvar tarefa feita:", error);
      Alert.alert("Erro", "Não consegui salvar essa tarefa agora.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveNote = async () => {
    try {
      await saveDailyStatus(user.uid, todayKey, {
        points: dailyXp,
        mood: selectedMood,
        note,
        completedTasks,
      });
      setNote("");

      Alert.alert("Prontinho 💜", "Seu desabafo foi guardado com carinho.");
    } catch (error) {
      console.log("Erro ao salvar desabafo:", error);
      Alert.alert(
        "Erro",
        "Não consegui salvar seu desabafo agora. Tente novamente."
      );
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível sair. Tente novamente.");
    }
  };

  const firstName = user.displayName?.split(" ")[0] || "Você";

  if (loadingDay) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.loadingText}>Carregando seu dia... 🌙</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SideMenu
        visible={menuVisible}
        slideAnim={slideAnim}
        firstName={firstName}
        totalXp={totalXp}
        level={level}
        onClose={closeMenu}
        onNavigateLevels={() =>
          navigation.navigate("Levels", { currentLevel: level })
        }
        onNavigateDesabafos={() =>
          navigation.navigate("MyRants")
        }
         onNavigateTasks={() => navigation.navigate("Tasks")}
        onLogout={handleLogout}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          firstName={firstName}
          photoURL={user.photoURL}
          onPressAvatar={openMenu}
        />

        <HighlightCard
          dailyXp={dailyXp}
          totalXp={totalXp}
          level={level}
          title={title}
          progress={progress}
          xpIntoLevel={xpIntoLevel}
          xpForNext={xpForNext}
          xpToNext={xpToNext}
          globalProgress={globalProgress}
        />

        <NoteSection
          note={note}
          onChangeNote={setNote}
          onSaveNote={handleSaveNote}
          saving={saving}
        />

        {supportMessage && (
          <SupportMessageBox message={supportMessage} />
        )}

        <View style={styles.footerMessage}>
          <Text style={styles.footerText}>
            Não importa quantos itens você marcou hoje.{"\n"}
            O importante é que você está aqui, tentando. 💜
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
