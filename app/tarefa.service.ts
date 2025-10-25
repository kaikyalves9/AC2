import { Injectable } from '@angular/core';
import { Tarefa } from './tarefa.interface';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [];
  private nextId = 1;

  listar(): Tarefa[] {
    return this.tarefas;
  }

  adicionar(tarefa: Omit<Tarefa, 'id' | 'concluida'>): void {
    const novaTarefa: Tarefa = {
      ...tarefa,
      id: this.nextId++,
      concluida: false
    };
    this.tarefas.push(novaTarefa);
  }

  remover(id: number): void {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }

getTotalTarefas(): number {
    return this.tarefas.length;
  }

  getTarefasConcluidas(): number {
    return this.tarefas.filter(t => t.concluida).length;
  }

  getTarefasPendentes(): number {
    return this.tarefas.filter(t => !t.concluida).length;
  }

  marcarConcluida(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = true;
    }
  }

  // Método para definir prazo de conclusão (se necessário, pode ser usado no componente)
  definirPrazo(id: number, prazo: Date): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.prazo = prazo;
    }
  }
}