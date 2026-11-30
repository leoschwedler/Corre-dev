import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  template: `<span [style.width.%]="percent()"></span>`,
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'percent()',
    '[attr.aria-label]': 'label()',
  },
  styles: `
    :host {
      display: block;
      height: 0.375rem;
      overflow: hidden;
      border-radius: 3px;
      background: var(--color-border);
    }
    span {
      display: block;
      height: 100%;
      background: var(--color-accent);
    }
  `,
})
export class ProgressBar {
  /** Percentual de 0 a 100; valores fora do intervalo sao limitados. */
  readonly value = input.required<number>();
  readonly label = input.required<string>();

  protected readonly percent = computed(() => {
    const value = this.value();
    return Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 0;
  });
}
