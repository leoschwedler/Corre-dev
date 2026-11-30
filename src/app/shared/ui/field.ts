import { Component, Directive, booleanAttribute, computed, inject, input } from '@angular/core';
import { uniqueId } from './unique-id';

/** Rotulo, dica e erro de um campo. O controle interno usa `appFieldControl`. */
@Component({
  selector: 'app-field',
  template: `
    <label [for]="id">
      {{ label() }}
      @if (optional()) {
        <span class="note">· opcional</span>
      }
    </label>
    <ng-content />
    @if (hint()) {
      <span class="note" [id]="hintId">{{ hint() }}</span>
    }
    @if (error()) {
      <span class="error" role="alert" [id]="errorId">{{ error() }}</span>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    .note {
      color: var(--color-text-subtle);
      font-size: var(--text-xs);
    }
    .error {
      color: var(--color-danger);
    }
  `,
})
export class Field {
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly error = input('');
  readonly optional = input(false, { transform: booleanAttribute });

  readonly id = uniqueId('field');
  readonly hintId = `${this.id}-hint`;
  readonly errorId = `${this.id}-error`;

  readonly describedBy = computed(() => {
    const ids = [this.hint() ? this.hintId : '', this.error() ? this.errorId : ''];
    return ids.filter(Boolean).join(' ') || null;
  });
}

@Directive({
  selector: 'input[appFieldControl], select[appFieldControl], textarea[appFieldControl]',
  host: {
    class: 'input',
    '[id]': 'field.id',
    '[attr.aria-describedby]': 'field.describedBy()',
    '[attr.aria-invalid]': 'field.error() ? "true" : null',
  },
})
export class FieldControl {
  protected readonly field = inject(Field);
}
