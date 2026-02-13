import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { auth } from "../../firebaseConfig";
import {
  initDB,
  getDailyStatus,
  getTotalXp,
  DailyStatus,
} from "../../database/db";
import { getLevelFromTotalXp } from "../../utils/xpSystem";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "Progress">;

type Mood = 1 | 2 | 3 | 4 | 5;

type DaySummary = {
  dateKey: string;
  label: string;
  mood: Mood | null;
  points: number;
  tasksCount: number;
};

export default function ProgressScreen({ navigation }: Props) {
  const user = auth.currentUser;

  const [loading, setLoading] = useState(true);
  const [totalXp, setTotalXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);

  const [tasksWeek, setTasksWeek] = useState(0);
  const [tasksMonth, setTasksMonth] = useState(0);
  const [daysWithCare, setDaysWithCare] = useState(0);
  const [last7Days, setLast7Days] = useState<DaySummary[]>([]);

  const [refreshing, setRefreshing] = useState(false);

  const getDateKey = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const getWeekdayLabel = (date: Date) => {
    const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    return days[date.getDay()];
  };

  const loadProgress = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      await initDB();

      const xp = await getTotalXp(user.uid);
      setTotalXp(xp);
      setCurrentLevel(getLevelFromTotalXp(xp).level);

      const today = new Date();

      const last7: DaySummary[] = [];
      const last30Status: DailyStatus[] = [];

      const promises: Promise<void>[] = [];

      for (let i = 0; i < 30; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateKey = getDateKey(d);

        const p = getDailyStatus(user.uid, dateKey).then((status) => {
          last30Status.push(status);

          if (i < 7) {
            const tasksCount = status.completedTasks?.length || 0;
            last7.push({
              dateKey,
              label: getWeekdayLabel(d),
              mood: status.mood ?? null,
              points: status.points,
              tasksCount,
            });
          }
        });

        promises.push(p);
      }

      await Promise.all(promises);

      last7.reverse();
      setLast7Days(last7);

      let weekTasks = 0;
      let monthTasks = 0;
      let careDays = 0;

      last30Status.forEach((status, index) => {
        const tasksCount = status.completedTasks?.length || 0;

        monthTasks += tasksCount;

        if (index < 7) {
          weekTasks += tasksCount;
        }

        const hadCare =
          (status.points ?? 0) > 0 ||
          (status.mood !== null && status.mood !== undefined) ||
          tasksCount > 0;

        if (hadCare) {
          careDays += 1;
        }
      });

      setTasksWeek(weekTasks);
      setTasksMonth(monthTasks);
      setDaysWithCare(careDays);
    } catch (error) {
      console.log("Erro ao carregar progresso:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
  useCallback(() => {
    loadProgress();
  }, [loadProgress])
);


  const onRefresh = useCallback(async () => {
  setRefreshing(true);
  await loadProgress();
  setRefreshing(false);
}, [loadProgress]);

  const pointsToMood = (points: number) => {
  if (points === 0) return "🌧️";       
  if (points <= 19) return "🌧️";       
  if (points <= 39) return "🌥️";        
  if (points <= 59) return "🌤️";        
  if (points <= 79) return "☀️";        
  return "✨";                           
};


  const moodColorFromPoints = (points: number) => {
  if (points === 0) return "#6b7280";
  if (points <= 19) return "#f97373";     
  if (points <= 39) return "#fb923c";     
  if (points <= 59) return "#e5e7eb";       
  if (points <= 79) return "#22c55e";      
  return "#a855f7";                        
};


  const maxPointsIn7Days =
    last7Days.length > 0
      ? Math.max(...last7Days.map((d) => d.points || 0))
      : 1;

  const renderMoodItem = ({ item }: { item: DaySummary }) => {
    const hasPoints = item.points > 0;
    const baseColor = moodColorFromPoints(item.points);

    let normalized = hasPoints ? item.points / maxPointsIn7Days : 0;
    if (normalized > 0 && normalized < 0.2) {
      normalized = 0.2;
    }
    const barWidthPercent = `${normalized * 100}%`;

    const icon = pointsToMood(item.points);

    return (
      <View style={styles.moodRow}>
        <View
          style={[
            styles.moodEmojiBubble,
            { backgroundColor: `${baseColor}33` },
          ]}
        >
          <Text style={styles.moodEmoji}>{icon}</Text>
        </View>

        <View style={styles.moodCenter}>
          <View style={styles.moodDayAndPoints}>
            <Text style={styles.moodDayLabel}>{item.label}</Text>
            <Text style={styles.moodPointsText}>
              {hasPoints ? `+${item.points} xp` : "Sem pontos"}
            </Text>
          </View>

          <View style={styles.moodBarContainer}>
            <View style={styles.moodBarBackground} />
            {hasPoints && (
              <View
                style={[
                  styles.moodBarFill,
                  {
                    width: barWidthPercent,
                    backgroundColor: baseColor,
                  },
                ]}
              />
            )}
          </View>
        </View>

        <View style={styles.moodTasksPill}>
          <Text style={styles.moodTasksText}>
            {item.tasksCount}{" "}
            {item.tasksCount === 1 ? "tarefa" : "tarefas"}
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonIcon}>←</Text>
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.headerLogo}>
            Soul
            <Text style={styles.headerLogoCare}>care</Text>
          </Text>
        </View>

        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>
            Carregando seu progresso... 💜
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const unlockedLevelsCount = currentLevel;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonIcon}>←</Text>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.headerLogo}>
          Soul
          <Text style={styles.headerLogoCare}>care</Text>
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
         refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor="#A5B4FC"      
      colors={["#A5B4FC"]}       
    />
  }
      >
        <View style={styles.levelCard}>
          <Text style={styles.levelCardLabel}>Seu nível atual</Text>
          <Text style={styles.levelCardValue}>LVL {currentLevel}</Text>
          <Text style={styles.levelCardXp}>{totalXp} XP acumulado</Text>
          <Text style={styles.levelCardHint}>
            Cada pequeno cuidado conta para sua jornada. 🌱
          </Text>
        </View>

        <View style={styles.row}>
          <View style={styles.smallCard}>
            <Text style={styles.smallCardLabel}>Tarefas na semana</Text>
            <Text style={styles.smallCardValue}>{tasksWeek}</Text>
            <Text style={styles.smallCardHint}>Últimos 7 dias</Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.smallCardLabel}>Tarefas no mês</Text>
            <Text style={styles.smallCardValue}>{tasksMonth}</Text>
            <Text style={styles.smallCardHint}>Últimos 30 dias</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.smallCard}>
            <Text style={styles.smallCardLabel}>Dias com cuidado</Text>
            <Text style={styles.smallCardValue}>{daysWithCare}</Text>
            <Text style={styles.smallCardHint}>
              Dias em que você fez algo por você
            </Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.smallCardLabel}>Níveis desbloqueados</Text>
            <Text style={styles.smallCardValue}>{unlockedLevelsCount}</Text>
            <Text style={styles.smallCardHint}>
              Cada nível é um marco da sua jornada 💫
            </Text>
          </View>
        </View>

        <View style={styles.moodCard}>
          <Text style={styles.moodTitle}>Seu humor nos últimos dias</Text>
          <Text style={styles.moodSubtitle}>
            Cada linha mostra como seu dia estava, quantos pontos você ganhou e
            quantas tarefas completou.
          </Text>

          {last7Days.length === 0 ? (
            <Text style={styles.emptyText}>
              Ainda não temos dados suficientes. Experimente registrar seu humor
              e completar algumas tarefas. 💜
            </Text>
          ) : (
            <>
              <FlatList
                data={last7Days}
                keyExtractor={(item) => item.dateKey}
                renderItem={renderMoodItem}
                scrollEnabled={false}
                contentContainerStyle={styles.moodList}
              />

<View style={styles.moodLegend}>
  <Text style={styles.moodLegendTitle}>O que significam os ícones?</Text>

  <View style={styles.moodLegendRow}>
    <Text style={styles.moodLegendIcon}>🌧️</Text>
    <Text style={styles.moodLegendText}>0–19 XP • Dia mais pesado, pouca energia.</Text>
  </View>

  <View style={styles.moodLegendRow}>
    <Text style={styles.moodLegendIcon}>🌥️</Text>
    <Text style={styles.moodLegendText}>20–39 XP • Dia nublado, algum cuidado feito.</Text>
  </View>

  <View style={styles.moodLegendRow}>
    <Text style={styles.moodLegendIcon}>🌤️</Text>
    <Text style={styles.moodLegendText}>40–59 XP • Dia bom, céu limpo.</Text>
  </View>

  <View style={styles.moodLegendRow}>
    <Text style={styles.moodLegendIcon}>☀️</Text>
    <Text style={styles.moodLegendText}>60–79 XP • Dia muito bom.</Text>
  </View>

  <View style={styles.moodLegendRow}>
    <Text style={styles.moodLegendIcon}>✨</Text>
    <Text style={styles.moodLegendText}>80+ XP • Dia excelente, brilho especial 💜</Text>
  </View>
</View>

            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
