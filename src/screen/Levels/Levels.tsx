import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { styles } from "./style";

import { LEVELS, LevelItem } from "../../utils/levelTitles"

type Props = NativeStackScreenProps<RootStackParamList, "Levels">;

// tipagem local dos params pra evitar o 'never'
type LevelsRouteParams = {
  currentLevel?: number;
};

export default function LevelsScreen({ route, navigation }: Props) {
  const params = (route.params as unknown as LevelsRouteParams) || {};
  const currentLevel = params.currentLevel ?? 1;

  const renderItem: ListRenderItem<LevelItem> = ({ item }) => {
    const unlocked = currentLevel >= item.level;
    const isCurrent = currentLevel === item.level;

    return (
      <View
        style={[
          styles.levelItem,
          unlocked ? styles.levelItemUnlocked : styles.levelItemLocked,
          isCurrent && styles.levelItemCurrent,
        ]}
      >
        <View
          style={[
            styles.levelBadge,
            unlocked ? styles.levelBadgeUnlocked : styles.levelBadgeLocked,
          ]}
        >
          <Text
            style={[
              styles.levelBadgeText,
              !unlocked && styles.levelBadgeTextLocked,
            ]}
          >
            {item.level}
          </Text>
        </View>

        <View style={styles.levelInfo}>
          <Text
            style={[
              styles.levelTitle,
              !unlocked && styles.levelTitleLocked,
            ]}
          >
            {item.title}
          </Text>

          <Text style={styles.levelUnlockText}>
            Desbloqueia ao alcançar o nível {item.level}
          </Text>
        </View>

        {isCurrent && <Text style={styles.currentTag}>Você está aqui ✨</Text>}
      </View>
    );
  };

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

      <View style={styles.currentLevelCard}>
        <Text style={styles.currentLevelLabel}>Seu nível atual</Text>
        <Text style={styles.currentLevelValue}>LVL {currentLevel}</Text>
        <Text style={styles.currentLevelHint}>
          Continue completando tarefas e cuidando de você para subir de nível. 💜
        </Text>
      </View>

      <Text style={styles.title}>Níveis Soulcare</Text>
      <Text style={styles.subtitle}>
        Você está no nível {currentLevel}.{"\n"}
        Níveis desbloqueados ficam mais destacados.
      </Text>

      <FlatList
        data={LEVELS}
        keyExtractor={(item) => String(item.level)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
}
