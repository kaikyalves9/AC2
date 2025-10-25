import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../tarefa.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styles: `
    .cadastro-container { max-width: 500px; margin: 0 auto; padding: 20px; }
    h2 { color: #000000ff; text-align: center; margin-bottom: 30px; }
    .tarefa-form { background: #f9f9f9; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0, 0, 0, 1); }
    .form-group { margin-bottom: 15px; }
    label { display: block; margin-bottom: 5px; font-weight: bold; color: #000000ff; }
    input, textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px; box-sizing: border-box; }
    .btn-cadastrar { width: 100%; padding: 12px; background-color: #007bff; color: white; border: none; border-radius: 4px; font-size: 16px; cursor: pointer; }
    .btn-cadastrar:disabled { background-color: #34526bff; cursor: not-allowed; }
    .navigation { margin-top: 20px; text-align: center; }
    .nav-link { display: inline-block; padding: 10px 20px; background-color: #35d808ff; color: white; text-decoration: none; border-radius: 4px; }
  `
})
export class CadastrarTarefa {
  titulo: string = '';
  descricao: string = '';
  prazo: string = '';

  constructor(
    private tarefaService: TarefaService,
    private router: Router
  ) { }

  cadastrar(): void {
    if (this.titulo.trim()) {
      this.tarefaService.adicionar({
        titulo: this.titulo,
        descricao: this.descricao,
        prazo: this.prazo ? new Date(this.prazo) : undefined
      });

      this.titulo = '';
      this.descricao = '';
      this.prazo = '';
      
      // Navega para a lista após cadastrar
      this.router.navigate(['/lista']);
    }
  }
}