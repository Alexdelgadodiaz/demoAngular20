import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    @if (show) {
      <div class="spinner">
        <div class="spinner__dot"></div>
        <span class="spinner__text">{{ text }}</span>
      </div>
    }
  `,
  styles: [`
    .spinner {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: #9ca3af;
      font-size: 0.9rem;
    }

    .spinner__dot {
      width: 0.75rem;
      height: 0.75rem;
      border-radius: 999px;
      border: 2px solid #4b5563;
      border-top-color: #22c55e;
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class LoadingSpinnerComponent {
  @Input() show = false;
  @Input() text = 'Cargando...';
}