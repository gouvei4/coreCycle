
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#020617",
    },
    scrollContent: {
        flexGrow: 1,
    },
    inner: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
    },

    // Cabeçalho / logo
    header: {
        marginBottom: 24,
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

    // Card
    card: {
        backgroundColor: "#050816",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#111827",
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.35,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
        elevation: 10,
    },

    title: {
        color: "#F9FAFB",
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 4,
    },
    subtitle: {
        color: "#9CA3AF",
        fontSize: 14,
        marginBottom: 20,
    },

    form: {
        marginBottom: 8,
    },
    label: {
        color: "#D1D5DB",
        fontSize: 13,
        marginBottom: 4,
    },
    input: {
        backgroundColor: "#020617",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#1F2937",
        paddingHorizontal: 12,
        paddingVertical: 10,
        color: "#E5E7EB",
        marginBottom: 10,
        fontSize: 14,
    },
    helperText: {
        color: "#6B7280",
        fontSize: 11,
        marginBottom: 12,
    },

    button: {
        backgroundColor: "#A855F7",
        paddingVertical: 12,
        borderRadius: 999,
        alignItems: "center",
        marginTop: 8,
        marginBottom: 10,
    },
    buttonText: {
        color: "#F9FAFB",
        fontSize: 16,
        fontWeight: "600",
    },

    linkText: {
        color: "#9CA3AF",
        fontSize: 13,
        textAlign: "center",
    },
    linkHighlight: {
        color: "#A855F7",
        fontWeight: "600",
    },

    backButton: {
        marginTop: 16,
        alignSelf: "center",
    },
    backText: {
        color: "#6B7280",
        fontSize: 13,
        textAlign: "center",
    },
});
