export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  concluida: boolean;
  prazo?: Date; // Opcional, para prazo de conclusão
}