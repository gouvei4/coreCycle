import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    color: "#E5E7EB",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 12,
  },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#4B5563",
    alignSelf: "flex-start",
  },
  logoutText: {
    color: "#E5E7EB",
    fontSize: 12,
    fontWeight: "500",
  },


  pointsLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  footerMessage: {
    marginTop: 8,
    alignItems: "center",
  },
  footerText: {
    color: "#9CA3AF",
    textAlign: "center",
    fontSize: 13,
    lineHeight: 18,
  },

  primaryButton: {
    backgroundColor: "#A855F7",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  primaryButtonText: {
    color: "#F9FAFB",
    fontSize: 14,
    fontWeight: "600",
  },
});