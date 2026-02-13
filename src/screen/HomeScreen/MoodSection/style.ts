import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  // desce mais o conteúdo geral
  scrollContent: {
    paddingTop: 40,
    paddingBottom: 120,
    paddingHorizontal: 20,
  },

  title: {
    color: "#E2E8F0",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },

  date: {
    color: "#64748B",
    fontSize: 13,
    textTransform: "capitalize",
    marginBottom: 20,
  },

  subtitle: {
    color: "#CBD5F6",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  moodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  moodLabel: {
    color: "#A7B0C6",
    fontSize: 14,
    marginBottom: 16,
    textAlign: "center",
  },

  box: {
    backgroundColor: "#0B1221",
    borderColor: "#1E293B",
    borderWidth: 1,
    padding: 14,
    borderRadius: 14,
    marginBottom: 22,
  },

  boxText: {
    color: "#E5E7EB",
    fontSize: 14,
    lineHeight: 20,
  },

  progressContainer: {
    marginBottom: 24,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  progressTitle: {
    color: "#AAB4C4",
    fontSize: 13,
  },

  progressPercent: {
    color: "#E5E7EB",
    fontSize: 13,
    fontWeight: "600",
  },

  progressBackground: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#0F172A",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#38BDF8",
  },

  tipTitle: {
    color: "#E5E7EB",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },

  tipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },

  tipChip: {
    backgroundColor: "#0B1221",
    borderColor: "#1E293B",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
  },

  tipChipDone: {
    backgroundColor: "#22C55E20",
    borderColor: "#22C55E",
  },

  tipChipText: {
    color: "#D1D5DB",
    fontSize: 12,
  },

  tipChipTextDone: {
    color: "#BBF7D0",
  },

  footerText: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
});
