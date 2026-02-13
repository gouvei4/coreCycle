import AsyncStorage from "@react-native-async-storage/async-storage";

export type Mood = 1 | 2 | 3 | 4 | 5;

export type DailyStatus = {
  points: number;
  mood: Mood | null;
  note: string;
  completedTasks: string[];
};

export type DesabafoItem = {
  dateKey: string;
  note: string;
};

const dailyKey = (userId: string, date: string) =>
  `dailyStatus:${userId}:${date}`;

const tasksKey = (userId: string, date: string) =>
  `tasksDone:${userId}:${date}`;

type StoredTask = {
  taskId: string;
  title: string;
  points: number;
};

export async function initDB() {
  return;
}

export async function getDailyStatus(
  userId: string,
  date: string
): Promise<DailyStatus> {
  try {
    const [dailyJson, tasksJson] = await Promise.all([
      AsyncStorage.getItem(dailyKey(userId, date)),
      AsyncStorage.getItem(tasksKey(userId, date)),
    ]);

    let points = 0;
    let mood: Mood | null = null;
    let note = "";

    if (dailyJson) {
      try {
        const parsed = JSON.parse(dailyJson);
        points = typeof parsed.points === "number" ? parsed.points : 0;
        mood =
          parsed.mood === null || typeof parsed.mood === "number"
            ? (parsed.mood as Mood | null)
            : null;
        note = typeof parsed.note === "string" ? parsed.note : "";
      } catch (e) {
        console.log("Erro ao parsear dailyStatus:", e);
      }
    }

    let completedTasks: string[] = [];
    if (tasksJson) {
      try {
        const parsed: StoredTask[] = JSON.parse(tasksJson);
        completedTasks = parsed.map((t) => t.taskId);
      } catch (e) {
        console.log("Erro ao parsear tasksDone:", e);
      }
    }

    return {
      points,
      mood,
      note,
      completedTasks,
    };
  } catch (error) {
    console.log("Erro em getDailyStatus (AsyncStorage):", error);
    return {
      points: 0,
      mood: null,
      note: "",
      completedTasks: [],
    };
  }
}

export async function saveDailyStatus(
  userId: string,
  date: string,
  status: DailyStatus
) {
  try {
    const toSave = {
      points: status.points,
      mood: status.mood,
      note: status.note,
    };

    await AsyncStorage.setItem(dailyKey(userId, date), JSON.stringify(toSave));
  } catch (error) {
    console.log("Erro em saveDailyStatus (AsyncStorage):", error);
  }
}

export async function addTaskDone(
  userId: string,
  date: string,
  taskId: string,
  title: string,
  points: number
) {
  try {
    const key = tasksKey(userId, date);
    const existing = await AsyncStorage.getItem(key);
    let list: StoredTask[] = [];

    if (existing) {
      try {
        list = JSON.parse(existing);
      } catch (e) {
        console.log("Erro ao parsear lista de tasksDone:", e);
      }
    }

    if (!list.find((t) => t.taskId === taskId)) {
      list.push({ taskId, title, points });
      await AsyncStorage.setItem(key, JSON.stringify(list));
    }
  } catch (error) {
    console.log("Erro em addTaskDone (AsyncStorage):", error);
  }
}

export async function getTotalXp(userId: string): Promise<number> {
  try {
    const allKeys = await AsyncStorage.getAllKeys();

    const myDailyKeys = allKeys.filter((key) =>
      key.startsWith(`dailyStatus:${userId}:`)
    );

    if (myDailyKeys.length === 0) return 0;

    const pairs = await AsyncStorage.multiGet(myDailyKeys);

    let total = 0;
    for (const [, value] of pairs) {
      if (!value) continue;

      try {
        const parsed = JSON.parse(value) as { points?: number };
        if (typeof parsed.points === "number") {
          total += parsed.points;
        }
      } catch (e) {
        console.log("Erro ao somar XP total:", e);
      }
    }

    return total;
  } catch (error) {
    console.log("Erro em getTotalXp (AsyncStorage):", error);
    return 0;
  }
}

export async function getAllDesabafos(userId: string): Promise<DesabafoItem[]> {
  try {
    const allKeys = await AsyncStorage.getAllKeys();

    const myDailyKeys = allKeys.filter((key) =>
      key.startsWith(`dailyStatus:${userId}:`)
    );

    if (myDailyKeys.length === 0) return [];

    const pairs = await AsyncStorage.multiGet(myDailyKeys);

    const items: DesabafoItem[] = [];

    for (const [key, value] of pairs) {
      if (!value) continue;

      try {
        const parsed = JSON.parse(value) as { note?: string };

        if (
          parsed.note &&
          typeof parsed.note === "string" &&
          parsed.note.trim() !== ""
        ) {
          const parts = key.split(":");
          const dateKey = parts[2] ?? "";

          if (dateKey) {
            items.push({
              dateKey,
              note: parsed.note,
            });
          }
        }
      } catch (e) {
        console.log("Erro ao parsear desabafo em getAllDesabafos:", e);
      }
    }

    items.sort((a, b) => b.dateKey.localeCompare(a.dateKey));

    return items;
  } catch (error) {
    console.log("Erro em getAllDesabafos (AsyncStorage):", error);
    return [];
  }
}
