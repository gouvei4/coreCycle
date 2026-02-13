import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

moodButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1F2937",
    justifyContent: "center",
    alignItems: "center",
  },
  moodButtonSelected: {
    borderColor: "#A855F7",
    backgroundColor: "#111827",
  },
  moodEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  moodText: {
    color: "#9CA3AF",
    fontSize: 11,
  },
  moodTextSelected: {
    color: "#E5E7EB",
    fontWeight: "600",
  },
})