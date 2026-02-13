import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  headerLeft: {
    flexShrink: 1,
    paddingRight: 8,
  },


  helloText: {
    color: "#F9FAFB",
    fontSize: 20,
    fontWeight: "600",
  },
  subtitleText: {
    color: "#9CA3AF",
    marginTop: 4,
    fontSize: 13,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#A855F7",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },

  avatarFallback: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4B5563",
  },

  avatarFallbackText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
})