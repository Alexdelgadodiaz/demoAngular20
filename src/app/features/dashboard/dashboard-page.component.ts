import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TodoStore } from '../../core/state/todo.store';

/**
 * Página de dashboard que muestra estadísticas básicas sobre las tareas y
 * enlaces a otras secciones. Usa señales computadas para derivar valores
 * reactivos del store de todos.
 */
@Component({
  standalone: true,
  selector: 'app-dashboard-page',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="cards">
      <article class="card">
        <h2>Total de tareas</h2>
        <p class="card__value">{{ totalTodos() }}</p>
        <p class="card__hint">Datos cargados vía HttpClient + Observable</p>
      </article>
      <article class="card">
        <h2>Completadas</h2>
        <p class="card__value">{{ completedTodos() }}</p>
      </article>
      <article class="card">
        <h2>Pendientes</h2>
        <p class="card__value">{{ pendingTodos() }}</p>
      </article>
    </section>
    <section class="cards cards--secondary">
      <article class="card card--link" routerLink="/todos">
        <h3>Ir a gestión de tareas</h3>
        <p>Lista filtrable con &#64;if, &#64;for y señales.</p>
      </article>
      <article class="card card--link" routerLink="/settings">
        <h3>Ajustes de usuario</h3>
        <p>Ejemplo de formularios reactivos + señales.</p>
      </article>
    </section>
  `,
  styles: [
    `
      .cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
      }
      .cards--secondary {
        margin-top: 1.5rem;
      }
      .card {
        background: #020617;
        border-radius: 1rem;
        padding: 1rem 1.25rem;
        border: 1px solid #1f2937;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      }
      .card__value {
        font-size: 2rem;
        font-weight: 700;
        margin: 0.5rem 0;
        color: #bbf7d0;
      }
      .card__hint {
        font-size: 0.8rem;
        color: #9ca3af;
      }
      .card--link {
        cursor: pointer;
        transition: transform 0.1s, border 0.1s, box-shadow 0.1s;
      }
      .card--link:hover {
        transform: translateY(-2px);
        border-color: rgba(34, 197, 94, 0.4);
        box-shadow: 0 12px 25px rgba(34, 197, 94, 0.25);
      }
    `
  ]
})
export class DashboardPageComponent {
  private readonly todoStore = inject(TodoStore);
  readonly totalTodos = computed(() => this.todoStore.filteredTodos().length);
  readonly completedTodos = computed(() => this.todoStore.filteredTodos().filter(t => t.completed).length);
  readonly pendingTodos = computed(() => this.todoStore.filteredTodos().filter(t => !t.completed).length);
}
