import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

/**
 * Interceptor funcional que registra en consola el tiempo de cada petición HTTP.
 * Aprovecha la API HttpInterceptorFn introducida en Angular 15+.
 */
export const httpLoggingInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const started = performance.now();
  return next(req).pipe(
    tap({
      next: () => {
        const elapsed = performance.now() - started;
        console.log(`[HTTP] ${req.method} ${req.url} (${elapsed.toFixed(0)} ms)`);
      },
      error: err => {
        const elapsed = performance.now() - started;
        console.error(
          `[HTTP ERROR] ${req.method} ${req.url} (${elapsed.toFixed(0)} ms)`,
          err
        );
      }
    })
  );
};
