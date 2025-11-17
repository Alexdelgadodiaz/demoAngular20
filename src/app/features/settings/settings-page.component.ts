import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

/**
 * Página de ajustes que muestra un formulario reactivo básico. Ilustra cómo
 * Angular combina formularios reactivos y plantillas standalone. Al enviar
 * el formulario se muestran los valores actuales en la consola.
 */
@Component({
  standalone: true,
  selector: 'app-settings-page',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h1>Ajustes de usuario</h1>
    <form [formGroup]="settingsForm" (ngSubmit)="save()" class="form">
      <div class="form__row">
        <label for="name">Nombre</label>
        <input id="name" type="text" formControlName="name" />
      </div>
      <div class="form__row">
        <label>
          <input type="checkbox" formControlName="notifications" />
          Recibir notificaciones
        </label>
      </div>
      <div class="form__actions">
        <button type="submit" [disabled]="settingsForm.invalid">Guardar</button>
      </div>
    </form>
    <section class="preview">
      <h2>Vista previa</h2>
      <pre>{{ settingsForm.value | json }}</pre>
    </section>
  `,
  styles: [
    `
      .form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        background: #020617;
        padding: 1rem 1.25rem;
        border-radius: 1rem;
        border: 1px solid #1f2937;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      }
      .form__row {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        color: #cbd5e1;
      }
      .form__row input[type='text'] {
        padding: 0.5rem 0.75rem;
        border-radius: 0.5rem;
        border: 1px solid #334155;
        background: #0f172a;
        color: #e5e7eb;
      }
      .form__actions {
        display: flex;
        justify-content: flex-end;
      }
      .form__actions button {
        background: #22c55e;
        color: #0f172a;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        cursor: pointer;
        font-weight: 600;
        transition: background 0.15s;
      }
      .form__actions button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .form__actions button:hover:not(:disabled) {
        background: #16a34a;
      }
      .preview {
        margin-top: 1.5rem;
        background: #020617;
        padding: 1rem;
        border-radius: 1rem;
        border: 1px solid #1f2937;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      }
      .preview pre {
        white-space: pre-wrap;
        word-break: break-word;
        color: #bbf7d0;
      }
    `
  ]
})
export class SettingsPageComponent {
  settingsForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    notifications: new FormControl(false, { nonNullable: true })
  });

  /**
   * Maneja la acción de envío del formulario. En la demo simplemente
   * muestra los valores en consola. En un escenario real se enviaría a un API.
   */
  save(): void {
    if (this.settingsForm.valid) {
      console.log('Datos guardados', this.settingsForm.value);
      alert('Datos guardados en consola.');
    }
  }
}
