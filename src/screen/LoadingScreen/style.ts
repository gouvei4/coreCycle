import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617", // fundo escuro elegante
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
  },
  logoSoul: {
    color: "#F9FAFB",
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  logoCare: {
    color: "#A855F7",
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: 6,
    textTransform: "uppercase",
    marginTop: -4,
  },
  slogan: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 10,
    textAlign: "center",
  },
  loaderCircle: {
    marginTop: 32,
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "#1F2937",
    borderTopColor: "#A855F7", // parte destacada do círculo
  },
  loadingText: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 12,
  },
});