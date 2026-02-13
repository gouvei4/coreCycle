import React from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

type HighlightCardProps = {
  dailyXp: number;
  totalXp: number;
  level: number;
  title?: string | null;
  progress: number;
  xpIntoLevel: number;
  xpForNext: number;
  xpToNext: number;
  globalProgress: number;
};

export function HighlightCard({
  dailyXp,
  totalXp,
  level,
  title,
  progress,
  xpIntoLevel,
  xpForNext,
  xpToNext,
  globalProgress,
}: HighlightCardProps) {
  return (
    <View style={styles.cardHighlight}>
      <View style={styles.cardHighlightHeader}>
        <Text style={styles.cardTitle}>Seu cuidado de hoje</Text>
      </View>

      <Text style={styles.dailyXpLabel}>
        Hoje: <Text style={styles.dailyXpValue}>{dailyXp} XP</Text>
      </Text>

      <View style={styles.levelRow}>
        <Text style={styles.levelText}>LVL {level}</Text>
        {title && <Text style={styles.nicknameText}>{title}</Text>}
      </View>

      <Text style={styles.pointsText}>{totalXp} XP TOTAL</Text>

      <View style={styles.progressBarContainer}>
        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${progress * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressBarText}>
          {xpIntoLevel} / {xpForNext} XP neste nível
        </Text>
        <Text style={styles.xpInfoText}>
          Faltam {Math.max(xpToNext, 0)} XP para o próximo nível.
        </Text>
      </View>

      <View style={{ marginTop: 12 }}>
        <View
          style={{
            height: 6,
            borderRadius: 999,
            backgroundColor: "#111827",
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: "100%",
              width: `${globalProgress * 100}%`,
              borderRadius: 999,
              backgroundColor: "#4C1D95",
            }}
          />
        </View>
        <Text style={styles.cardHint}>
          {Math.round(globalProgress * 10000) / 100}% da jornada até o nível
          1000.
        </Text>
      </View>

      <Text style={styles.cardHint}>
        Cada pequeno gesto conta. Não precisa ser perfeito.
      </Text>
    </View>
  );
}
