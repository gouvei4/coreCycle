// src/screens/Levels/style.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingRight: 10,
  },

  backButtonIcon: {
    color: "#A5B4FC",
    fontSize: 20,
    marginRight: 4,
  },

  backButtonText: {
    color: "#A5B4FC",
    fontSize: 16,
    fontWeight: "500",
  },

  headerLogo: {
    color: "#E5E7EB",
    fontSize: 18,
    fontWeight: "600",
  },

  headerLogoCare: {
    color: "#8B5CF6",
    fontSize: 20,
    fontWeight: "800",
  },

  currentLevelCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#4C1D95",
  },

  currentLevelLabel: {
    color: "#9CA3AF",
    fontSize: 13,
    marginBottom: 4,
  },

  currentLevelValue: {
    color: "#F9FAFB",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 6,
  },

  currentLevelHint: {
    color: "#D1D5DB",
    fontSize: 13,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#F9FAFB",
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 12,
  },

  listContent: {
    paddingBottom: 24,
  },

  levelItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
  },

  levelItemUnlocked: {
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#8B5CF6",
  },

  levelItemLocked: {
    backgroundColor: "#0B1120",
    borderWidth: 1,
    borderColor: "#111827",
    opacity: 0.6,
  },

  levelItemCurrent: {
    borderColor: "#FBBF24",
    borderWidth: 1.5,
    opacity: 1,
  },

  levelBadge: {
    width: 46,
    height: 46,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  levelBadgeUnlocked: {
    backgroundColor: "#8B5CF6",
  },

  levelBadgeLocked: {
    backgroundColor: "#1F2937",
  },

  levelBadgeText: {
    color: "#F9FAFB",
    fontWeight: "800",
    fontSize: 16,
  },

  levelBadgeTextLocked: {
    color: "#9CA3AF",
  },

  levelInfo: {
    flex: 1,
  },

  levelTitle: {
    color: "#F9FAFB",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },

  levelTitleLocked: {
    color: "#9CA3AF",
  },

  levelUnlockText: {
    color: "#6B7280",
    fontSize: 12,
  },

  currentTag: {
    fontSize: 11,
    color: "#FBBF24",
    marginLeft: 8,
  },
});
