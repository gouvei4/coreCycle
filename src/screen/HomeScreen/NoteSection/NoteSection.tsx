import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./style";

type NoteSectionProps = {
  note: string;
  onChangeNote: (value: string) => void;
  onSaveNote: () => void;
  saving: boolean;
};

export function NoteSection({
  note,
  onChangeNote,
  onSaveNote,
  saving,
}: NoteSectionProps) {
  return (
    <View style={styles.noteBox}>
      <Text style={styles.noteTitle}>Quer desabafar um pouco?</Text>
      <TextInput
        style={styles.noteInput}
        placeholder="Você pode escrever o que quiser aqui. Ninguém vai te julgar. 💜"
        placeholderTextColor="#999"
        multiline
        value={note}
        onChangeText={onChangeNote}
      />
      <TouchableOpacity
        style={styles.saveNoteButton}
        onPress={onSaveNote}
        disabled={saving}
      >
        <Text style={styles.saveNoteText}>Guardar desabafo</Text>
      </TouchableOpacity>
    </View>
  );
}