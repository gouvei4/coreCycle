import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "./style";

type MoodButtonProps = {
  emoji: string;
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled: boolean;
};

export function MoodButton({
  emoji,
  label,
  selected,
  onPress,
  disabled,
}: MoodButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.moodButton,
        selected && styles.moodButtonSelected,
        disabled && !selected && { opacity: 0.5 },
      ]}
      onPress={onPress}
      activeOpacity={0.85}
      disabled={disabled}
    >
      <Text style={styles.moodEmoji}>{emoji}</Text>
      <Text
        style={[styles.moodText, selected && styles.moodTextSelected]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}