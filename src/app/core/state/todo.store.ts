import { Injectable, computed, effect, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

/**
 * Store reactivo para la gestión de tareas. Combina Observables de HttpClient
 * con señales para filtros y snapshot de UI.
 */
@Injectable({ providedIn: 'root' })
export class TodoStore {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  // Signals de UI para filtros
  readonly searchTerm = signal('');
  readonly showOnlyCompleted = signal(false);

  // Stream base de todos obtenidos vía HttpClient. Limitamos el número
  // de elementos para la demo y hacemos shareReplay para memorizar la respuesta.
  private readonly todos$: Observable<Todo[]> = this.http.get<Todo[]>(this.apiUrl).pipe(
    map(todos => todos.slice(0, 20)),
    shareReplay(1)
  );

  // Snapshot almacenado en una señal. Se actualiza una vez al obtener
  // los datos remotos.
  private readonly _snapshot = signal<Todo[]>([]);

  // Computed que filtra la lista en función de las señales de UI
  readonly filteredTodos = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const onlyCompleted = this.showOnlyCompleted();
    return this._snapshot().filter(todo => {
      const matchesTerm = todo.title.toLowerCase().includes(term);
      const matchesCompleted = !onlyCompleted || todo.completed;
      return matchesTerm && matchesCompleted;
    });
  });

  constructor(private readonly http: HttpClient) {
    // Suscribimos el observable y almacenamos los datos en el snapshot
    effect(() => {
      this.todos$.subscribe(todos => this._snapshot.set(todos));
    });
  }

  /**
   * Invierte el estado completed de un todo determinado.
   */
  toggleCompleted(todoId: number): void {
    this._snapshot.update(list =>
      list.map(t => (t.id === todoId ? { ...t, completed: !t.completed } : t))
    );
  }
}
