export type Task = {
  id: string;
  titulo: string;
  pontos: number;
};

export const TASKS_DEFAULT: Task[] = [
  { id: "1", titulo: "Beber água", pontos: 30 },
  { id: "2", titulo: "Sair um pouco de casa", pontos: 40 },
  { id: "3", titulo: "Respirar fundo por 5 minutos", pontos: 35 },
  { id: "4", titulo: "Mandar mensagem pra alguém", pontos: 30 },
];