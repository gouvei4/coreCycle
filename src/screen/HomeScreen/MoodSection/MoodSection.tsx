import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Mood } from "../../../utils/soulcare";
import { styles } from "./style";
import { MoodButton } from "../../../components/MoodButton";

// Agora as props são opcionais, mas você pode simplesmente
// usar <MoodSection /> no Tab sem passar nada.
type MoodSectionProps = {
  selectedMood?: Mood | null;
  onSelectMood?: (mood: Mood) => void;
};

const moodLabel = (mood: Mood | null) => {
  switch (mood) {
    case 1:
      return "Muito mal";
    case 2:
      return "Cansado";
    case 3:
      return "Neutro";
    case 4:
      return "Bem";
    case 5:
      return "Muito bem";
    default:
      return "Como você está hoje?";
  }
};

const moodMessage = (mood: Mood | null) => {
  switch (mood) {
    case 1:
      return "Respira fundo. Hoje pode estar pesado, mas você não está sozinho(a). 💜";
    case 2:
      return "Você pode estar cansado, mas isso não te define. 🌙";
    case 3:
      return "Dias neutros fazem parte. Um cuidado pequeno já ajuda. ✨";
    case 4:
      return "Que bom que está bem! Aproveite esse momento. 😌";
    case 5:
      return "Dia iluminado! Que energia boa. 🌟";
    default:
      return "Escolha um emoji para registrar seu humor de hoje. 🌱";
  }
};

const ALL_TIPS = [
  "Beber água",
  "Alongar 2 minutos",
  "Respirar fundo 5x",
  "Ouvir uma música",
  "Mandar mensagem pra alguém querido",
  "Olhar pela janela por 1 minuto",
  "Anotar 1 coisa boa do dia",
  "Ficar 1 minuto longe do celular",
  "Correr por 10 minutos",
  "Fazer 10 agachamentos",
  "Arrumar a cama",
  "Passar hidratante nas mãos",
  "Dar uma volta rápida pela casa",
  "Tomar um chá",
  "Fazer 5 minutos de meditação",
  "Agradecer por algo hoje",
  "Tomar um banho relaxante",
  "Ler 1 página de um livro",
  "Sorrir por 10 segundos",
  "Escrever 1 pensamento positivo",
  "Escutar sua música favorita",
  "Fechar os olhos e respirar 1 minuto",
  "Lavar o rosto com água fria",
  "Abrir a janela e respirar ar fresco",
  "Alongar pescoço e ombros",
  "Limpar sua mesa rapidamente",
  "Organizar 1 item fora do lugar",
  "Tomar sol por 2 minutos",
  "Colocar uma música calma",
  "Escrever uma coisa boa do seu dia",
  "Ficar em silêncio por 30 segundos",
  "Apagar 2 fotos do celular",
  "Beber água com limão",
  "Caminhar pela casa por 20 passos",
  "Alongar as costas encostando nos pés",
  "Fazer respiração profunda por 30 segundos",
  "Ver uma foto que te faz feliz",
  "Comer uma fruta",
  "Fechar os olhos por 10 segundos",
  "Alongar os braços pra cima",
  "Agradecer mentalmente alguém",
  "Arrumar rapidamente o que está ao redor",
  "Tomar ar fresco na porta de casa",
  "Cuidar de uma planta",
  "Enviar um áudio positivo pra alguém",
  "Massagear as mãos por alguns segundos",
  "Fazer alongamento de gato e vaca",
  "Respirar fundo olhando pro céu",
  "Ficar 1 minuto sem tocar no celular",
  "Alongar os ombros em círculos",
];

function getRandomTips(all: string[], count: number) {
  const arr = [...all];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function MoodSection({
  selectedMood: externalMood,
  onSelectMood,
}: MoodSectionProps) {
  // estado interno de humor, usado quando o pai não passa nada
  const [internalMood, setInternalMood] = useState<Mood | null>(null);

  // se o pai mandar um selectedMood, usa ele; se não, usa o interno
  const selectedMood = externalMood ?? internalMood;

  const todayLabel = useMemo(() => {
    const now = new Date();
    return now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
    });
  }, []);

  const dailyTips = useMemo(() => getRandomTips(ALL_TIPS, 5), []);
  const [completedTips, setCompletedTips] = useState<string[]>([]);

  const handleTipPress = (tip: string) => {
    setCompletedTips((prev) =>
      prev.includes(tip) ? prev.filter((t) => t !== tip) : [...prev, tip]
    );
  };

  // 0% e cada ideia vale 20%
  const totalTips = dailyTips.length; // 5
  const percentPerTip = 100 / totalTips;
  const progress = percentPerTip * completedTips.length;

  // 👉 Função principal: quando clicar no EMOJI
  const handleMoodPress = (mood: Mood) => {
    if (selectedMood === null) {
      // primeiro registro do dia
      setInternalMood(mood);
      onSelectMood?.(mood);
      Alert.alert(
        "Check-in registrado",
        "Seu humor de hoje foi registrado. 🌱"
      );
    } else {
      // já tinha humor registrado
      Alert.alert(
        "Check-in diário",
        "Você já registrou seu humor hoje. Amanhã tem um novo check-in. 🌱"
      );
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Cabeçalho */}
        <Text style={styles.title}>Como você está se sentindo?</Text>
        <Text style={styles.date}>{todayLabel}</Text>

        {/* Subtítulo simples (não precisa ser clicável mais) */}
        <Text style={styles.subtitle}>Como você está hoje?</Text>

        {/* Emojis – AGORA CLICÁVEIS E FUNCIONANDO */}
        <View style={styles.moodRow}>
          <MoodButton
            emoji="😞"
            label="Muito mal"
            selected={selectedMood === 1}
            onPress={() => handleMoodPress(1)}
            disabled={false}
          />

          <MoodButton
            emoji="😕"
            label="Cansado"
            selected={selectedMood === 2}
            onPress={() => handleMoodPress(2)}
            disabled={false}
          />

          <MoodButton
            emoji="😐"
            label="Neutro"
            selected={selectedMood === 3}
            onPress={() => handleMoodPress(3)}
            disabled={false}
          />

          <MoodButton
            emoji="🙂"
            label="Bem"
            selected={selectedMood === 4}
            onPress={() => handleMoodPress(4)}
            disabled={false}
          />

          <MoodButton
            emoji="😄"
            label="Muito bem"
            selected={selectedMood === 5}
            onPress={() => handleMoodPress(5)}
            disabled={false}
          />
        </View>

        {/* Texto do humor */}
        <Text style={styles.moodLabel}>{moodLabel(selectedMood)}</Text>

        {/* Caixa de mensagem */}
        <View style={styles.box}>
          <Text style={styles.boxText}>{moodMessage(selectedMood)}</Text>
        </View>

        {/* Barra de progresso */}
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Cuidado de hoje</Text>
            <Text style={styles.progressPercent}>
              {Math.round(progress)}%
            </Text>
          </View>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>
        </View>

        {/* Sugestões */}
        <Text style={styles.tipTitle}>Ideias rápidas pra agora</Text>
        <View style={styles.tipsRow}>
          {dailyTips.map((tip) => {
            const done = completedTips.includes(tip);
            return (
              <TouchableOpacity
                key={tip}
                style={[styles.tipChip, done && styles.tipChipDone]}
                onPress={() => handleTipPress(tip)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.tipChipText,
                    done && styles.tipChipTextDone,
                  ]}
                >
                  {tip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.footerText}>
          Registrar seu humor já é um ato de cuidado. 🌱
        </Text>
      </ScrollView>
    </View>
  );
}
