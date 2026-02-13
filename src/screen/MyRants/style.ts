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

  emptyText: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },

  listContent: {
    paddingBottom: 24,
    paddingTop: 4,
  },

  card: {
    backgroundColor: "#0B1120",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  // 🆕 cabeçalho do card (data, no futuro pode ter humor/ícone)
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  dateText: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  noteText: {
    color: "#E5E7EB",
    fontSize: 14,
    lineHeight: 20,
  },

  // 🆕 link "Ver mais / Ver menos"
  verMaisText: {
    marginTop: 6,
    fontSize: 12,
    color: "#A5B4FC",
    fontWeight: "500",
  },
});
