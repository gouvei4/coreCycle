import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./style";

type HomeHeaderProps = {
  firstName: string;
  photoURL?: string | null;
  onPressAvatar: () => void;
};

export function HomeHeader({ firstName, photoURL, onPressAvatar }: HomeHeaderProps) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerLeft}>
        <Text style={styles.helloText}>Olá, {firstName} 👋</Text>
        <Text style={styles.subtitleText}>
          Um passo por vez já é progresso. 💜
        </Text>
      </View>

      <TouchableOpacity onPress={onPressAvatar} style={styles.avatarContainer}>
        {photoURL ? (
          <Image source={{ uri: photoURL }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarFallbackText}>
              {firstName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}
