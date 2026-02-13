import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";
import { RootStackParamList } from "../../../App";
import { auth } from "../../firebaseConfig";
import { getAllDesabafos, DesabafoItem } from "../../database/db";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "MyRants">;

export default function MyRantsScreen({ navigation }: Props) {
  const user = auth.currentUser;
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<DesabafoItem[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const formatDate = (dateKey: string) => {
    const [year, month, day] = dateKey.split("-");
    return `${day}/${month}/${year}`;
  };

  const loadDesabafos = useCallback(async () => {
    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getAllDesabafos(user.uid);

      const sorted = [...data].sort((a, b) =>
        a.dateKey < b.dateKey ? 1 : -1
      );

      setItems(sorted);
    } catch (error) {
      console.log("Erro ao carregar desababos:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      loadDesabafos();
    }, [loadDesabafos])
  );

  const handlePressCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderItem = ({ item }: { item: DesabafoItem }) => {
    const isExpanded = expandedId === item.dateKey;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.card}
        onPress={() => handlePressCard(item.dateKey)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.dateText}>{formatDate(item.dateKey)}</Text>
        </View>

        <Text
          style={styles.noteText}
          numberOfLines={isExpanded ? undefined : 3}
        >
          {item.note}
        </Text>

        <Text style={styles.verMaisText}>
          {isExpanded
            ? "Recolher este desabafo ▲"
            : "Ler este desabafo completo ▼"}
        </Text>
      </TouchableOpacity>
    );
  };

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

        <Text style={styles.headerTitle}>Meus desabafos</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>
            Buscando seus desabafos com carinho... 🌙
          </Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>
            Você ainda não guardou nenhum desabafo.{"\n"}
            Quando você escrever algo no campo de desabafo da Home,{"\n"}
            ele aparece aqui pra você revisitar com calma. 💜
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.dateKey}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
}
