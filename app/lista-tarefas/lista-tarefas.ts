import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../tarefa.service';
import { Tarefa } from '../tarefa.interface';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-tarefas.html',
  styles: `
    .lista-container { max-width: 800px; margin: 0 auto; padding: 20px; }
    h2 { color: #333; text-align: center; margin-bottom: 30px; }
    .contadores { display: flex; justify-content: center; gap: 20px; margin-bottom: 30px; }
    .contador-item { text-align: center; padding: 15px; border-radius: 8px; min-width: 100px; }
    .contador-item.total { background-color: #b85a17ff; color: white; }
    .contador-item.concluidas { background-color: #28a745; color: white; }
    .contador-item.pendentes { background-color: #07b5ffff; color: #212529; }
    .contador-numero { display: block; font-size: 24px; font-weight: bold; }
    .mensagem-vazia { text-align: center; padding: 40px; background-color: #f8f9fa; border-radius: 8px; color: #6c757d; font-size: 18px; }
    .tarefa-item { display: flex; justify-content: space-between; align-items: flex-start; padding: 20px; margin-bottom: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .tarefa-item.pendente { background-color: #f0f0f0ff; border-left: 4px solid #17a2b8; }
    .tarefa-item.concluida { background-color: #d4edda; border-left: 4px solid #28a745; }
    .tarefa-conteudo { flex: 1; }
    .tarefa-conteudo h3 { margin: 0 0 10px 0; color: #333; }
    .tarefa-titulo-concluida { text-decoration: underline; color: #28a745 !important; }
    .tarefa-descricao { margin: 0 0 10px 0; color: #666; line-height: 1.4; }
    .tarefa-metadados { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: #6c757d; }
    .prazo { color: #dc3545; font-weight: bold; }
    .status.concluida { color: #28a745; font-weight: bold; }
    .tarefa-acoes { display: flex; flex-direction: column; gap: 10px; margin-left: 15px; }
    .btn-concluir { padding: 8px 16px; background-color: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; }
    .btn-remover { padding: 8px 16px; background-color: #fd7e14; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; }
    .navigation { margin-top: 30px; text-align: center; }
    .nav-link { display: inline-block; padding: 12px 24px; background-color: #198042ff; color: white; text-decoration: none; border-radius: 4px; }
  `
})
export class ListaTarefas implements OnInit {
  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) { }

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    this.tarefas = this.tarefaService.listar();
  }

  removerTarefa(id: number): void {
    this.tarefaService.remover(id);
    this.carregarTarefas();
  }

  concluirTarefa(id: number): void {
    this.tarefaService.marcarConcluida(id);
    this.carregarTarefas();
  }

  getTotalTarefas(): number {
    return this.tarefaService.getTotalTarefas();
  }

  getTarefasConcluidas(): number {
    return this.tarefaService.getTarefasConcluidas();
  }

  getTarefasPendentes(): number {
    return this.tarefaService.getTarefasPendentes();
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleString('pt-BR');
  }
}