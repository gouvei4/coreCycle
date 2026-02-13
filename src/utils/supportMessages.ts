export const SUPPORT_MESSAGES = [
  "Você fez o suficiente por hoje. Isso já é incrível. 💜",
  "Um passo por vez ainda é um passo.",
  "Orgulhe-se de ter tentado, mesmo cansado.",
  "Você merece cuidado, especialmente nos dias difíceis.",
  "Obrigada por não desistir de você hoje. 🌱",
];

export const getRandomSupportMessage = () => {
  const idx = Math.floor(Math.random() * SUPPORT_MESSAGES.length);
  return SUPPORT_MESSAGES[idx];
};