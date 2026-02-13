import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617", // bg-zinc-950
    paddingHorizontal: 16,
    paddingTop: 8,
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
    paddingHorizontal: 10,
  },

  backButtonIcon: {
    color: "#A5B4FC",
    fontSize: 20,
    marginRight: 4,
  },

  backButtonText: {
    color: "#A5B4FC",
    fontSize: 15,
    fontWeight: "500",
  },

  headerLogo: {
    fontSize: 20,
    fontWeight: "800",
    color: "#e5e7eb",
    letterSpacing: 1,
  },

  headerLogoCare: {
    color: "#a855f7",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#e5e7eb",
    fontSize: 14,
  },

  // CARD NIVEL / XP
  levelCard: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(24, 24, 27, 0.95)",
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.4)",
    marginBottom: 16,
  },

  levelCardLabel: {
    color: "#a5b4fc",
    fontSize: 13,
    marginBottom: 4,
  },

  levelCardValue: {
    color: "#f9fafb",
    fontSize: 28,
    fontWeight: "800",
  },

  levelCardXp: {
    color: "#c4b5fd",
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
  },

  levelCardHint: {
    color: "#9ca3af",
    marginTop: 8,
    fontSize: 13,
  },

  // ROW CARDS
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },

  smallCard: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.35)",
  },

  smallCardLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 4,
  },

  smallCardValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
  },

  smallCardHint: {
    marginTop: 4,
    fontSize: 11,
    color: "#94a3b8",
  },

  // HUMOR CARD
  moodCard: {
    marginTop: 4,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "rgba(17, 24, 39, 0.95)",
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.35)",
    flex: 1,
  },

  moodTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#e5e7eb",
    marginBottom: 4,
  },

  moodSubtitle: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 10,
  },

  emptyText: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 8,
  },

  scrollContent: {
    paddingBottom: 90,
  },

  moodList: {
    paddingTop: 8,
  },

  moodRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  moodEmojiBubble: {
    width: 42,
    height: 42,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  moodEmoji: {
    fontSize: 26,
    includeFontPadding: false,
    textAlignVertical: "center",
  },

  moodCenter: {
    flex: 1,
  },

  moodDayAndPoints: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },

  moodDayLabel: {
    fontSize: 13,
    color: "#e5e7eb",
    fontWeight: "500",
  },

  moodPointsText: {
    fontSize: 12,
    color: "#a5b4fc",
    fontWeight: "500",
  },

  moodBarContainer: {
    width: "100%",
    height: 8,
    borderRadius: 999,
    overflow: "hidden",
  },

  moodBarBackground: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(55, 65, 81, 0.8)",
  },

  moodBarFill: {
    height: "100%",
    borderRadius: 999,
  },

  moodTasksPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(148, 163, 184, 0.16)",
    marginLeft: 8,
  },

  moodTasksText: {
    fontSize: 11,
    color: "#e5e7eb",
    fontWeight: "500",
  },

  moodLegend: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.3)",
    paddingTop: 10,
  },

  moodLegendTitle: {
    fontSize: 13,
    color: "#e5e7eb",
    fontWeight: "600",
    marginBottom: 6,
  },

  moodLegendRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },

  moodLegendIcon: {
    width: 24,
    fontSize: 16,
    marginRight: 6,
  },

  moodLegendText: {
    flex: 1,
    fontSize: 12,
    color: "#9ca3af",
  },
});
