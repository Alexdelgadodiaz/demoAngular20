import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';
import { httpLoggingInterceptor } from './app/core/api/http-logging.interceptor';

/*
 * Punto de entrada de la aplicación. Utiliza la API bootstrapApplication para
 * arrancar un árbol de componentes standalone. Aquí se configuran los
 * providers globales como el router, HttpClient e interceptores.
 */
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideHttpClient(withInterceptors([httpLoggingInterceptor])),
    provideAnimations()
  ]
}).catch(err => console.error(err));
