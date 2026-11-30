import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form } from '@angular/forms/signals';
import { Checkbox } from './checkbox';
import { ProgressBar } from './progress-bar';
import { Segmented } from './segmented';

@Component({
  imports: [Checkbox, Segmented, FormField],
  template: `
    <app-checkbox [formField]="form.done">feito</app-checkbox>
    <app-segmented legend="prioridade" [options]="options" [formField]="form.priority" />
  `,
})
class FormHost {
  readonly model = signal({ done: false, priority: 'media' });
  readonly form = form(this.model);
  readonly options = [
    { value: 'alta', label: 'Alta' },
    { value: 'media', label: 'Média' },
  ];
}

describe('controles com Signal Forms', () => {
  async function setup() {
    const fixture = TestBed.createComponent(FormHost);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      checkbox: element.querySelector<HTMLInputElement>('input[type="checkbox"]')!,
      radios: Array.from(element.querySelectorAll<HTMLInputElement>('input[type="radio"]')),
    };
  }

  it('leva a interacao para o modelo', async () => {
    const { fixture, checkbox, radios } = await setup();

    checkbox.click();
    radios[0].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.model()).toEqual({ done: true, priority: 'alta' });
  });

  it('mostra na tela o que muda no modelo', async () => {
    const { fixture, checkbox, radios } = await setup();
    expect(radios.map((radio) => radio.checked)).toEqual([false, true]);

    fixture.componentInstance.model.set({ done: true, priority: 'alta' });
    await fixture.whenStable();

    expect(checkbox.checked).toBe(true);
    expect(radios.map((radio) => radio.checked)).toEqual([true, false]);
  });

  it('usa o mesmo name para os radios do grupo', async () => {
    const { radios } = await setup();

    expect(new Set(radios.map((radio) => radio.name)).size).toBe(1);
  });
});

describe('ProgressBar', () => {
  it.each([
    [40.4, '40'],
    [-5, '0'],
    [130, '100'],
    [Number.NaN, '0'],
  ])('limita %s a %s', async (value, expected) => {
    const fixture = TestBed.createComponent(ProgressBar);
    fixture.componentRef.setInput('label', 'semana');
    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).getAttribute('aria-valuenow')).toBe(expected);
  });
});
