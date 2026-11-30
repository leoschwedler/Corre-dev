import { Component, input } from '@angular/core';

export type StatTone = 'neutral' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'app-stat-card',
  template: `
    <span class="label">{{ label() }}</span>
    <span class="value">{{ value() }}</span>
    @if (caption()) {
      <span class="caption">{{ caption() }}</span>
    }
  `,
  host: { '[attr.data-tone]': 'tone()' },
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      padding: var(--space-4) var(--space-5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-surface-raised);
    }
    :host([data-tone='success']) {
      border-color: var(--color-accent-border);
      background: var(--color-accent-soft);
    }
    .label {
      color: var(--color-text-muted);
    }
    .value {
      font: 600 1.625rem/1.1 var(--font-sans);
      overflow-wrap: anywhere;
    }
    :host([data-tone='success']) .value {
      color: var(--color-accent);
    }
    :host([data-tone='warning']) .value {
      color: var(--color-warning);
    }
    :host([data-tone='danger']) .value {
      color: var(--color-danger);
    }
    .caption {
      color: var(--color-text-subtle);
      font-size: var(--text-xs);
    }
  `,
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly caption = input('');
  readonly tone = input<StatTone>('neutral');
}
