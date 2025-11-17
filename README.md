# Demo Angular 20 Avanzado

Este repositorio contiene un ejemplo *skeleton* de una aplicación Angular 20 que
demuestra varias capacidades modernas del framework. Se utilizan componentes
*standalone*, ruteo con carga perezosa, guards funcionales, interceptores
funcionales, servicios basados en `Observable`, el nuevo sistema de señales
(`signal`, `computed`, `effect`), así como el control de flujo de plantillas
`@if` y `@for`.

## Requisitos previos

* Tener instalado [Node.js](https://nodejs.org/) **versión 20** o superior. Angular 20
  dejó de dar soporte a Node 18; consulta la tabla de compatibilidad oficial
  para más detalles【580156483950086†L52-L56】.
* Angular 20 requiere **TypeScript 5.8** o superior【947760534098865†L23-L29】. Esta
  plantilla ya declara una versión compatible en `package.json`.
* Instalar la CLI de Angular de forma global (versión 20):

```bash
npm install -g @angular/cli@20
```

## Instalación y ejecución

1. Descomprime este proyecto y accede al directorio `demo-angular20-advanced`.
2. Instala las dependencias definidas en `package.json`:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   ng serve
   ```

4. Abre tu navegador en `http://localhost:4200` y verás el dashboard de la demo.

## Estructura del proyecto

```
demo-angular20-advanced/
├── src/
│   ├── app/
│   │   ├── app.component.ts        # Componente raíz con layout y router
│   │   ├── app.routes.ts           # Definición de rutas y lazy loading
│   │   ├── core/
│   │   │   ├── api/http-logging.interceptor.ts  # Interceptor funcional para logging HTTP
│   │   │   ├── auth/
│   │   │   │   ├── auth.service.ts   # Servicio de autenticación con señales
│   │   │   │   └── auth.guard.ts     # Guard funcional de ruta
│   │   │   └── state/todo.store.ts   # Store de tareas usando Observables y señales
│   │   ├── shared/
│   │   │   ├── layout/main-layout.component.ts   # Layout principal con navegación
│   │   │   └── ui/loading-spinner.component.ts   # Componente de indicador de carga
│   │   └── features/
│   │       ├── dashboard/dashboard-page.component.ts # Página de estadísticas
│   │       ├── todos/todos-page.component.ts         # Página de lista y filtros de tareas
│   │       └── settings/settings-page.component.ts   # Página de ajustes de usuario
│   ├── index.html               # Documento HTML principal
│   ├── main.ts                  # Punto de entrada que arranca la app
│   └── styles.scss              # Estilos globales
├── angular.json                 # Configuración del CLI
├── package.json                 # Dependencias y scripts de npm
└── tsconfig*.json               # Configuración de TypeScript
```

## Uso

* **Dashboard** – muestra el número total de tareas, completadas y pendientes, usando
  computeds derivados de señales.
* **Todos** – permite filtrar la lista de tareas por texto y por estado (completada/pending). Utiliza
  formularios reactivos (`FormControl`), operadores de RxJS (`debounceTime` y `distinctUntilChanged`), señales para filtros
  y el nuevo control de flujo `@if` y `@for` para renderizar condicionalmente.
* **Settings** – incluye un formulario reactivo simple para modificar ajustes de usuario, con validación
  y vista previa de los datos.

Este proyecto pretende servir como punto de partida o referencia para explorar las
características avanzadas de Angular 20. Puedes ampliar las pantallas,
añadir servicios reales, integrar librerías externas o configurar tu propio sistema de diseño.
