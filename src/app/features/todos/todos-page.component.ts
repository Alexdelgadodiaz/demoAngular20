import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { TodoStore } from '../../core/state/todo.store';
import { LoadingSpinnerComponent } from '../../shared/ui/loading-spinner.component';

@Component({
  standalone: true,
  selector: 'app-todos-page',
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent],
  template: `
    <section class="panel">
      <header class="panel__header">
        <h1>Todos</h1>
        <app-loading-spinner
          [show]="isLoading()"
          text="Cargando datos...">
        </app-loading-spinner>
      </header>

      <div class="panel__filters">
        <input
          [formControl]="searchControl"
          type="search"
          placeholder="Buscar por título..."
        />

        <label class="toggle">
          <input
            type="checkbox"
            [checked]="todoStore.showOnlyCompleted()"
            (change)="onToggleCompleted($event)"
          />
          <span>Mostrar sólo completadas</span>
        </label>
      </div>

      <ul class="todo-list">
        @if (todoStore.filteredTodos().length === 0) {
          <li class="todo-list__empty">
            No hay tareas que coincidan con el filtro.
          </li>
        } @else {
          @for (todo of todoStore.filteredTodos(); track todo.id) {
            <li class="todo-list__item">
              <label>
                <input
                  type="checkbox"
                  [checked]="todo.completed"
                  (change)="todoStore.toggleCompleted(todo.id)"
                />
                <span [class.todo-list__item--done]="todo.completed">
                  {{ todo.title }}
                </span>
              </label>
            </li>
          }
        }
      </ul>
    </section>
  `,
  styles: [`
    .panel {
      background: #020617;
      border-radius: 1rem;
      border: 1px solid #1f2937;
      padding: 1.25rem 1.5rem;
      box-shadow: 0 8px 20px rgba(0,0,0,0.35);
      color: #e5e7eb;
    }

    .panel__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .panel__filters {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1rem;
    }

    .panel__filters input[type="search"] {
      flex: 1;
      padding: 0.45rem 0.6rem;
      border-radius: 999px;
      border: 1px solid #374151;
      background: #020617;
      color: #e5e7eb;
    }

    .panel__filters input[type="search"]:focus {
      outline: none;
      border-color: #22c55e;
      box-shadow: 0 0 0 1px #22c55e66;
    }

    .toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.9rem;
      color: #9ca3af;
    }

    .todo-list {
      margin: 0;
      padding: 0;
      border-top: 1px solid #1f2937;
    }

    .todo-list__item {
      padding: 0.5rem 0;
      border-bottom: 1px solid #111827;
    }

    .todo-list__item label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }

    .todo-list__item--done {
      text-decoration: line-through;
      color: #6b7280;
    }

    .todo-list__empty {
      padding: 0.75rem 0;
      color: #9ca3af;
      font-size: 0.9rem;
    }
  `]
})
export class TodosPageComponent {
  readonly todoStore = inject(TodoStore);

  // control de búsqueda
  readonly searchControl = new FormControl('', { nonNullable: true });

  // señal de estado de carga (muy simple, se podría mejorar)
  readonly isLoading = signal(true);

  constructor() {
    // reacciona a cambios del input de búsqueda
    this.searchControl.valueChanges
      .pipe(
        debounceTime(250),
        distinctUntilChanged()
      )
      .subscribe(term => {
        this.todoStore.searchTerm.set(term.toLowerCase());
      });

    // simulamos que cuando el store se hidrata, dejamos de “cargar”
    effect(() => {
      const items = this.todoStore.filteredTodos();
      if (items.length > 0 && this.isLoading()) {
        this.isLoading.set(false);
      }
    });
  }

  onToggleCompleted(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.todoStore.showOnlyCompleted.set(input.checked);
  }
}