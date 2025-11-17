import { Injectable, computed, effect, signal } from '@angular/core';
import { Observable, of, delay, tap } from 'rxjs';

export interface User {
  id: number;
  name: string;
  roles: string[];
}

/**
 * Servicio de autenticación simple basado en señales. Para mantener la demo
 * autocontenida, no realiza peticiones HTTP reales. El método login
 * devuelve un Observable simulando latencia de red y actualiza el state.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>({
    id: 1,
    name: 'Demo User',
    roles: ['user', 'admin']
  }); // en vez de null

  //private readonly _user = signal<User | null>(null);
  readonly user = computed(() => this._user());
  readonly isLoggedIn = computed(() => !!this._user());
  readonly isAdmin = computed(() => !!this._user()?.roles.includes('admin'));

  constructor() {
    // Efecto de ejemplo para mostrar cuando cambia el usuario
    effect(() => {
      console.log('[Auth] user changed:', this._user());
    });
  }

  /**
   * Simula un inicio de sesión asíncrono. En una app real aquí se usaría
   * HttpClient.post() para llamar a un API de autenticación.
   */
  login(username: string, password: string): Observable<User> {
    const fakeUser: User = {
      id: 1,
      name: username,
      roles: ['user', 'admin']
    };
    return of(fakeUser).pipe(
      delay(500),
      tap(user => this._user.set(user))
    );
  }

  /**
   * Cierra la sesión limpiando la señal de usuario.
   */
  logout(): void {
    this._user.set(null);
  }
}
