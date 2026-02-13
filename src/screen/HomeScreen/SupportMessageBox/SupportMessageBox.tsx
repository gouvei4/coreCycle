import React from "react";
import { View, Text } from "react-native";
import { styles } from "./style";

type SupportMessageBoxProps = {
  message: string;
};

export function SupportMessageBox({ message }: SupportMessageBoxProps) {
  return (
    <View style={styles.supportBox}>
      <Text style={styles.supportText}>{message}</Text>
    </View>
  );
}