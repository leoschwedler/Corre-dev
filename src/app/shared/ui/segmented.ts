import { Component, booleanAttribute, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { uniqueId } from './unique-id';

export interface SegmentedOption {
  value: string;
  label: string;
}

/** Escolha unica com radios nativos: as setas do teclado ja funcionam. */
@Component({
  selector: 'app-segmented',
  template: `
    <fieldset [disabled]="disabled()">
      <legend>{{ legend() }}</legend>
      <div class="options">
        @for (option of options(); track option.value) {
          <label>
            <input
              type="radio"
              [name]="groupName"
              [value]="option.value"
              [checked]="option.value === value()"
              (change)="value.set(option.value)"
              (blur)="touch.emit()"
            />
            <span>{{ option.label }}</span>
          </label>
        }
      </div>
    </fieldset>
  `,
  styles: `
    :host {
      display: block;
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0 0 var(--space-2);
    }
    .options {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
    }
    label {
      position: relative;
      flex: 1 1 auto;
      cursor: pointer;
    }
    input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    span {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: var(--size-control);
      padding: 0 var(--space-3);
      border: 1px solid var(--color-border-control);
      border-radius: var(--radius-md);
      color: var(--color-text-muted);
      pointer-events: none;
    }
    input:checked + span {
      border-color: var(--color-accent);
      background: var(--color-accent-soft);
      color: var(--color-accent);
      font-weight: 700;
    }
    input:focus-visible + span {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }
    fieldset:disabled label {
      opacity: 0.5;
    }
  `,
})
export class Segmented implements FormValueControl<string> {
  readonly value = model('');
  readonly options = input.required<readonly SegmentedOption[]>();
  readonly legend = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  protected readonly groupName = uniqueId('segmented');
}
