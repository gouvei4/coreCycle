import { StyleSheet } from "react-native";



export const styles = StyleSheet.create({
  tabBarContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#020617",
    paddingHorizontal: 14,
    paddingVertical: 12,
},

  tabsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  slider: {
    position: "absolute",
    top: 6,
    bottom: 6,
    left: 6,
    backgroundColor: "#b31dd8ff",
    borderRadius: 999,
    opacity: 0.35,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
});
