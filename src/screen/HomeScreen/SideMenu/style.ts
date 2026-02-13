import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    flexDirection: "row",
  },

 menuContainer: {
  width: 260,
  backgroundColor: "#111827",
  paddingTop: 40,
  paddingHorizontal: 18,
  paddingBottom: 24,
  borderTopRightRadius: 20,
  borderBottomRightRadius: 20,
},

  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  menuBrand: {
    fontSize: 18,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 2,
  },

  menuBrandCare: {
    color: "#8B5CF6",
  },

  menuUserName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E5E7EB",
    marginTop: 2,
  },

  menuCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },

  menuCloseButtonText: {
    color: "#9CA3AF",
    fontSize: 16,
  },

  /* ---------------- CARD DE ESTATÍSTICAS ---------------- */

  menuStatsCard: {
    backgroundColor: "#0F172A",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1E293B",
    marginBottom: 18,
  },

  menuStatsLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },

  menuStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  menuLevelText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  menuXpText: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  menuStatsHint: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 6,
  },

  /* ---------------- SEÇÕES DO MENU ---------------- */

  menuSection: {
    marginBottom: 16,
  },

  menuSectionTitle: {
    color: "#9CA3AF",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },

  /* ---------------- ITENS DO MENU ---------------- */

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 10,
  },

  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuItemEmoji: {
    fontSize: 18,
    marginRight: 10,
  },

  menuItemText: {
    fontSize: 15,
    color: "#E5E7EB",
  },

  menuItemChevron: {
    color: "#6B7280",
    fontSize: 18,
  },

  /* ---------------- LOGOUT ---------------- */

  menuItemLogout: {
    marginTop: 4,
  },

  menuItemTextLogout: {
    color: "#F87171",
    fontWeight: "700",
  },

  /* ---------------- FOOTER ---------------- */

  menuFooter: {
    marginTop: 10,
  },

  menuFooterText: {
    color: "#6B7280",
    fontSize: 11,
    textAlign: "center",
  },
});
