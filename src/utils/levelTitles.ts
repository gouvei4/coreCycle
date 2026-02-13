
export type LevelItem = {
  level: number;  
  title: string; 
  unlock: number; 
};

const BASE_LEVELS: LevelItem[] = [
  { level: 1,  title: "Início da Jornada",      unlock: 0 },
  { level: 5,  title: "🌱 Iniciante da Paz",    unlock: 5 },
  { level: 10, title: "🌿 Guardião do Equilíbrio", unlock: 10 },
  { level: 20, title: "🌸 Mentor da Serenidade",   unlock: 20 },
  { level: 30, title: "🔮 Mestre da Harmonia",     unlock: 30 },
  { level: 40, title: "🌟 Espírito Luminado",      unlock: 40 },
  { level: 50, title: "🕊️ Sábio da Alma",         unlock: 50 },
];

const EXTRA_LEVELS: LevelItem[] = [
  { level: 100,  title: "🔥 Guardião da Chama Interna",    unlock: 100 },
  { level: 150,  title: "🌌 Viajante dos Sonhos",          unlock: 150 },
  { level: 200,  title: "🌙 Guardião da Calmaria",         unlock: 200 },
  { level: 250,  title: "🌊 Mestre das Marés Emocionais",  unlock: 250 },
  { level: 300,  title: "🌻 Luz do Amanhecer Interior",    unlock: 300 },
  { level: 350,  title: "🧘 Sábio do Silêncio",            unlock: 350 },
  { level: 400,  title: "🌈 Arquiteto da Esperança",       unlock: 400 },
  { level: 450,  title: "🌋 Força Inabalável",             unlock: 450 },
  { level: 500,  title: "⚡ Desperto da Consciência",      unlock: 500 },
  { level: 550,  title: "🌠 Guia das Estrelas",            unlock: 550 },
  { level: 600,  title: "🏔️ Guardião das Alturas",        unlock: 600 },
  { level: 650,  title: "🕯️ Iluminador de Caminhos",      unlock: 650 },
  { level: 700,  title: "🎇 Centelha Infinita",            unlock: 700 },
  { level: 750,  title: "🎐 Guardião dos Bons Ventos",     unlock: 750 },
  { level: 800,  title: "💫 Sonhador dos Horizontes",      unlock: 800 },
  { level: 850,  title: "🌀 Mestre do Fluxo Interior",     unlock: 850 },
  { level: 900,  title: "🌌 Alma Cósmica",                 unlock: 900 },
  { level: 950,  title: "💜 Coração Sereno",               unlock: 950 },
  { level: 1000, title: "✨ Lenda da Soulcare",            unlock: 1000 },
];

export const LEVELS: LevelItem[] = [...BASE_LEVELS, ...EXTRA_LEVELS];


export const getLevelTitle = (level: number): string | null => {
  const lastUnlocked = LEVELS
    .filter((item) => level >= item.level)
    .sort((a, b) => a.level - b.level)
    .at(-1);

  return lastUnlocked ? lastUnlocked.title : null;
};
