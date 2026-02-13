
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

    noteBox: {
        marginHorizontal: 16,
        marginBottom: 16,
        padding: 16,
        borderRadius: 16,
        backgroundColor: "#14091e",
    },
    noteTitle: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
    },
    noteInput: {
        minHeight: 90,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#2b143e",
        padding: 10,
        color: "#fff",
        textAlignVertical: "top",
        marginBottom: 12,
        fontSize: 14,
    },
    saveNoteButton: {
        alignSelf: "flex-end",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: "#6c3cff",
    },
    saveNoteText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
})