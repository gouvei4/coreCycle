import React from "react";
import {
  Modal,
  TouchableOpacity,
  Text,
  View,
  Animated,
} from "react-native";
import { styles } from "./style";

type SideMenuProps = {
  visible: boolean;
  slideAnim: Animated.Value;
  firstName: string;
  totalXp: number;
  level: number;
  onClose: () => void;
  onNavigateLevels: () => void;
  onLogout: () => void;
  onNavigateDesabafos: () => void;
  onNavigateTasks: () => void;
};

export function SideMenu({
  visible,
  slideAnim,
  firstName,
  totalXp,
  level,
  onClose,
  onNavigateLevels,
  onLogout,
  onNavigateDesabafos,
  onNavigateTasks, 
}: SideMenuProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableOpacity
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <Animated.View
          style={[
            styles.menuContainer,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <TouchableOpacity activeOpacity={1} onPress={() => {}}>
            <View style={styles.menuHeader}>
              <View>
                <Text style={styles.menuBrand}>
                  SOUL
                  <Text style={styles.menuBrandCare}>CARE</Text>
                </Text>
                <Text style={styles.menuUserName}>Olá, {firstName} 👋</Text>
              </View>

              <TouchableOpacity
                onPress={onClose}
                style={styles.menuCloseButton}
                activeOpacity={0.8}
              >
                <Text style={styles.menuCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.menuStatsCard}>
              <Text style={styles.menuStatsLabel}>Resumo da jornada</Text>

              <View style={styles.menuStatsRow}>
                <View>
                  <Text style={styles.menuLevelText}>LVL {level}</Text>
                  <Text style={styles.menuXpText}>{totalXp} XP total</Text>
                </View>
              </View>

              <Text style={styles.menuStatsHint}>
                Cada pequeno gesto conta. Você não precisa ser perfeito. 💜
              </Text>
            </View>

            <View style={styles.menuSection}>
              <Text style={styles.menuSectionTitle}>Navegação</Text>

              <TouchableOpacity
                style={styles.menuItem}
                activeOpacity={0.8}
                onPress={() => {
                  onClose();
                  onNavigateTasks();
                }}
              >
                <View style={styles.menuItemLeft}>
                  <Text style={styles.menuItemEmoji}>✅</Text>
                  <Text style={styles.menuItemText}>Tarefas diárias</Text>
                </View>
                <Text style={styles.menuItemChevron}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                activeOpacity={0.8}
                onPress={() => {
                  onClose();
                  onNavigateDesabafos();
                }}
              >
                <View style={styles.menuItemLeft}>
                  <Text style={styles.menuItemEmoji}>📓</Text>
                  <Text style={styles.menuItemText}>Meus desabafos</Text>
                </View>
                <Text style={styles.menuItemChevron}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                activeOpacity={0.8}
                onPress={() => {
                  onClose();
                  onNavigateLevels();
                }}
              >
                <View style={styles.menuItemLeft}>
                  <Text style={styles.menuItemEmoji}>📈</Text>
                  <Text style={styles.menuItemText}>Total XP / Níveis</Text>
                </View>
                <Text style={styles.menuItemChevron}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.menuSection}>
              <Text style={styles.menuSectionTitle}>Conta</Text>

              <TouchableOpacity
                style={[styles.menuItem, styles.menuItemLogout]}
                activeOpacity={0.8}
                onPress={() => {
                  onClose();
                  onLogout();
                }}
              >
                <View style={styles.menuItemLeft}>
                  <Text style={styles.menuItemEmoji}>🚪</Text>
                  <Text
                    style={[styles.menuItemText, styles.menuItemTextLogout]}
                  >
                    Sair da conta
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.menuFooter}>
              <Text style={styles.menuFooterText}>
                Soulcare • um espaço seguro pra você se cuidar. 🌙
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}
