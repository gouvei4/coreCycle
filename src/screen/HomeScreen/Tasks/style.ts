import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 10,
    paddingVertical: 6,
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
  headerTitle: {
    flex: 1,
    textAlign: "center",
    marginRight: 40,
    fontSize: 18,
    fontWeight: "600",
    color: "#F9FAFB",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    gap: 8,
  },
  loadingText: {
    color: "#E5E7EB",
    fontSize: 14,
    textAlign: "center",
  },
  summaryCard: {
    backgroundColor: "#0B1120",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1F2937",
    marginBottom: 12,
  },
  summaryTitle: {
    color: "#F9FAFB",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  summaryLine: {
    color: "#E5E7EB",
    fontSize: 14,
  },
  summaryHighlight: {
    color: "#A5B4FC",
    fontWeight: "700",
  },
  summaryHint: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 6,
  },
  listContent: {
    paddingBottom: 24,
  },
  taskCard: {
    backgroundColor: "#0B1120",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#1F2937",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskCardDone: {
    borderColor: "#22C55E44",
    backgroundColor: "#022C22",
  },
  taskCardDisabled: {
    opacity: 0.6,
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "#4B5563",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkboxChecked: {
    borderColor: "#22C55E",
    backgroundColor: "#22C55E",
  },
  checkboxIcon: {
    color: "#022C22",
    fontSize: 14,
    fontWeight: "700",
  },
  taskTextContainer: {
    flex: 1,
  },
  taskTitle: {
    color: "#F9FAFB",
    fontSize: 14,
    fontWeight: "500",
  },
  taskTitleDone: {
    textDecorationLine: "line-through",
    color: "#BBF7D0",
  },
  taskDescription: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
  },
  pointsTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#4C1D95",
  },
  pointsText: {
    color: "#C4B5FD",
    fontSize: 12,
    fontWeight: "600",
  },
});