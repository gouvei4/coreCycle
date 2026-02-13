import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

    cardHighlight: {
        backgroundColor: "#050816",
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#1F2937",
        shadowColor: "#000",
        shadowOpacity: 0.35,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 12 },
        elevation: 8,
    },

    cardHighlightHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
    },

    cardTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 8,
    },

    dailyXpLabel: {
        fontSize: 14,
        color: "#e5e5e5",
    },


    dailyXpValue: {
        fontWeight: "700",
    },

    levelRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 8,
    },

    levelText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#fff",
    },

    nicknameText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#fbd38d",
    },

    pointsText: {
        color: "#A855F7",
        fontSize: 32,
        fontWeight: "800",
        marginTop: 4,
    },


    progressBarContainer: {
        marginTop: 10,
    },

    progressBarBackground: {
        width: "100%",
        height: 10,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.15)",
        overflow: "hidden",
    },

    progressBarFill: {
        height: "100%",
        borderRadius: 999,
        backgroundColor: "#A855F7",
    },

    progressBarText: {
        marginTop: 4,
        fontSize: 12,
        color: "#f5f5f5",
    },


    xpInfoText: {
        marginTop: 4,
        fontSize: 13,
        color: "#ddd",
    },

    cardHint: {
        color: "#9CA3AF",
        fontSize: 13,
        marginTop: 8,
    },

})