"use strict";

import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";

import { styles } from "./style";
import { RootStackParamList } from "../../../../App";
import { auth } from "../../../firebaseConfig";
import {
  addTaskDone,
  DailyStatus,
  getDailyStatus,
  initDB,
  saveDailyStatus,
} from "../../../database/db";
import { SUGGESTED_TASKS, Task } from "../../../utils/tasksLevel";

type Props = NativeStackScreenProps<RootStackParamList, "Tasks">;


function stringToSeed(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getDailyTasksForDay(
  dateKey: string,
  allTasks: Task[],
  limit: number
): Task[] {
  const seed = stringToSeed(dateKey);
  const rand = mulberry32(seed);

  const arr = [...allTasks];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr.slice(0, Math.min(limit, arr.length));
}

const TASKS_PER_DAY = 10;

export default function TarefasScreen({ navigation }: Props) {
  const user = auth.currentUser;
  const [loading, setLoading] = useState(true);
  const [dailyStatus, setDailyStatus] = useState<DailyStatus | null>(null);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [todayKey, setTodayKey] = useState<string>("");
  const [dailyTasks, setDailyTasks] = useState<Task[]>([]);

  useEffect(() => {
    const getDateKey = () => {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    setTodayKey(getDateKey());

    const interval = setInterval(() => {
      const newKey = getDateKey();
      setTodayKey((prev) => (prev === newKey ? prev : newKey));
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!todayKey) return;
    const tasksForDay = getDailyTasksForDay(
      todayKey,
      SUGGESTED_TASKS,
      TASKS_PER_DAY
    );
    setDailyTasks(tasksForDay);
  }, [todayKey]);

  const loadDay = useCallback(async () => {
    if (!user || !todayKey) {
      setLoading(false);
      return;
    }

    try {
      await initDB();
      setLoading(true);
      const status = await getDailyStatus(user.uid, todayKey);

      setDailyStatus(status);
      setCompletedTasks(status.completedTasks || []);
    } catch (error) {
      console.log("Erro ao carregar status diário / tarefas:", error);
      Alert.alert(
        "Ops...",
        "Não consegui carregar suas tarefas de hoje. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }, [user, todayKey]);

  useFocusEffect(
    useCallback(() => {
      loadDay();
    }, [loadDay])
  );

  useEffect(() => {
    if (todayKey && user) {
      loadDay();
    }
  }, [todayKey, user, loadDay]);

  const handleCompleteTask = async (task: Task) => {
    if (!user || !todayKey) return;

    if (completedTasks.includes(task.id)) {
      Alert.alert("Tarefa já concluída", "Você já marcou essa tarefa hoje. 💜");
      return;
    }

    try {
      await addTaskDone(user.uid, todayKey, task.id, task.title, task.points);

      const current = await getDailyStatus(user.uid, todayKey);

      const updated: DailyStatus = {
        ...current,
        points: current.points + task.points,
      };

      await saveDailyStatus(user.uid, todayKey, updated);

      setDailyStatus(updated);
      setCompletedTasks(updated.completedTasks || []);
    } catch (error) {
      console.log("Erro ao concluir tarefa:", error);
      Alert.alert(
        "Ops...",
        "Não consegui registrar essa tarefa agora. Tente novamente."
      );
    }
  };

  const renderTask = ({ item }: { item: Task }) => {
    const isDone = completedTasks.includes(item.id);
    const disabled = isDone;

    return (
      <TouchableOpacity
        style={[styles.taskCard, isDone && styles.taskCardDone]}
        activeOpacity={0.8}
        onPress={() => handleCompleteTask(item)}
        disabled={disabled}
      >
        <View style={styles.taskLeft}>
          <View style={[styles.checkbox, isDone && styles.checkboxChecked]}>
            {isDone && <Text style={styles.checkboxIcon}>✓</Text>}
          </View>
          <View style={styles.taskTextContainer}>
            <Text
              style={[styles.taskTitle, isDone && styles.taskTitleDone]}
              numberOfLines={2}
            >
              {item.title}
            </Text>
            <Text style={styles.taskDescription}>
              Toque para marcar como concluída
            </Text>
          </View>
        </View>

        <View style={styles.pointsTag}>
          <Text style={styles.pointsText}>{item.points} xp</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const tasksCount = completedTasks.length;
  const pointsToday = dailyStatus?.points ?? 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonIcon}>←</Text>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Tarefas de hoje</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Seu cuidado de hoje</Text>
        <Text style={styles.summaryLine}>
          <Text style={styles.summaryHighlight}>{tasksCount}</Text> tarefas
          concluídas hoje
        </Text>
        <Text style={styles.summaryLine}>
          <Text style={styles.summaryHighlight}>{pointsToday}</Text> pontos hoje
          💜
        </Text>
        <Text style={styles.summaryHint}>
          Pequenos passos contam muito. Escolha algumas tarefas que façam sentido
          pra você agora.
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>
            Carregando suas tarefas sugeridas... 🌱
          </Text>
        </View>
      ) : (
  <FlatList
  data={dailyTasks}
  keyExtractor={(item) => item.id}
  renderItem={renderTask}
  contentContainerStyle={[
    styles.listContent,
    { paddingBottom: 90 },
  ]}
/>
      )}
    </SafeAreaView>
  );
}
