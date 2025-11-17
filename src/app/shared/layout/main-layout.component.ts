import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

/**
 * Componente de layout principal. Define la cabecera con navegación y un slot
 * mediante <ng-content> para el contenido de cada página. Los estilos se
 * basan en tailwind-esque tokens para ofrecer un look moderno.
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  template: `
    <div class="layout">
      <header class="layout__header">
        <div class="layout__brand">
          <span class="layout__logo">🅰️</span>
          <span class="layout__title">Angular 20 Demo</span>
        </div>
        <nav class="layout__nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
          <a routerLink="/todos" routerLinkActive="active" class="nav-link">Todos</a>
          <a routerLink="/settings" routerLinkActive="active" class="nav-link">Settings</a>
        </nav>
      </header>
      <main class="layout__content">
        <ng-content></ng-content>
      </main>
    </div>
  `,
  styles: [
    `
      .layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background: #0f172a;
        color: #e5e7eb;
      }
      .layout__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 1.5rem;
        background: #020617;
        border-bottom: 1px solid #1f2937;
      }
      .layout__brand {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
      }
      .layout__logo {
        font-size: 1.5rem;
      }
      .layout__nav {
        display: flex;
        gap: 1rem;
      }
      .nav-link {
        text-decoration: none;
        color: #9ca3af;
        font-size: 0.95rem;
        padding: 0.25rem 0.75rem;
        border-radius: 999px;
        transition: background 0.15s, color 0.15s;
      }
      .nav-link:hover {
        background: #111827;
        color: #e5e7eb;
      }
      .nav-link.active {
        background: rgba(34, 197, 94, 0.2);
        color: #bbf7d0;
        border: 1px solid rgba(34, 197, 94, 0.4);
      }
      .layout__content {
        flex: 1;
        padding: 1.5rem;
      }
    `
  ]
})
export class MainLayoutComponent {}
