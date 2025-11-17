import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Guard funcional que impide acceder a rutas hijas si el usuario no está logado.
 * Si no hay usuario en el AuthService se redirige al dashboard.
 */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) {
    // En una app real se redirigiría a la página de login
    router.navigateByUrl('/dashboard');
    return false;
  }
  return true;
};
