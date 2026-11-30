import { Component, booleanAttribute, input, model, output } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

/**
 * Checkbox nativo. O conteudo projetado e o rotulo; sem texto visivel,
 * informe `ariaLabel`.
 */
@Component({
  selector: 'app-checkbox',
  template: `
    <label>
      <input
        type="checkbox"
        [checked]="checked()"
        [disabled]="disabled()"
        [attr.aria-label]="ariaLabel() || null"
        (change)="onChange($event)"
        (blur)="touch.emit()"
      />
      <span class="content"><ng-content /></span>
    </label>
  `,
  styles: `
    :host {
      display: block;
    }
    label {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      min-height: var(--size-control);
      min-width: var(--size-control);
      cursor: pointer;
    }
    input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      margin: 0;
      accent-color: var(--color-accent);
    }
    input:disabled {
      cursor: not-allowed;
    }
    .content {
      min-width: 0;
    }
    .content:empty {
      display: none;
    }
  `,
})
export class Checkbox implements FormCheckboxControl {
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('');
  readonly touch = output<void>();

  protected onChange(event: Event): void {
    this.checked.set((event.target as HTMLInputElement).checked);
  }
}
