import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    justifyContent: "space-between",
  },

  // Cabeçalho
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  brandSoul: {
    color: "#F9FAFB",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 2,
  },
  brandCare: {
    color: "#A855F7",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 2,
  },
  appTag: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 4,
  },

  // Card central
  card: {
    backgroundColor: "#020617",
    borderRadius: 24,
    padding: 20,
    marginTop: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1F2937",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(168,85,247,0.12)",
    marginBottom: 16,
  },
  pillText: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "500",
  },
  title: {
    color: "#F9FAFB",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },

  // Bullet points
  bulletList: {
    marginBottom: 20,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  bulletIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  bulletText: {
    color: "#D1D5DB",
    fontSize: 13,
    flex: 1,
  },

  // Botões
  buttonsContainer: {
    marginTop: 4,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: "#A855F7",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    color: "#F9FAFB",
    fontSize: 16,
    fontWeight: "600",
  },
  primarySubText: {
    color: "#E5E7EB",
    fontSize: 11,
    marginTop: 2,
  },
  secondaryButton: {
    borderColor: "#4B5563",
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: {
    color: "#E5E7EB",
    fontSize: 15,
    fontWeight: "500",
  },
  secondarySubText: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 2,
  },

  // Botão sair
  exitButton: {
    alignSelf: "center",
    marginBottom: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  exitText: {
    color: "#6B7280",
    fontSize: 12,
    textDecorationLine: "underline",
  },

  // Rodapé
  footerContainer: {
    marginTop: 4,
  },
  footerTitle: {
    color: "#E5E7EB",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
  },
  footerText: {
    color: "#6B7280",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
});
