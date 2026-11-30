import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Field, FieldControl } from './field';

@Component({
  imports: [Field, FieldControl],
  template: `
    <app-field label="email" [hint]="hint()" [error]="error()">
      <input appFieldControl type="email" />
    </app-field>
  `,
})
class Host {
  readonly hint = signal('');
  readonly error = signal('');
}

describe('Field', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, element, input: element.querySelector('input')! };
  }

  it('liga o rotulo ao controle', async () => {
    const { element, input } = await setup();

    expect(input.id).toBeTruthy();
    expect(element.querySelector('label')!.htmlFor).toBe(input.id);
    expect(input.hasAttribute('aria-describedby')).toBe(false);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  it('associa dica e erro ao controle', async () => {
    const { fixture, element, input } = await setup();
    fixture.componentInstance.hint.set('Use o email da conta.');
    fixture.componentInstance.error.set('Informe o email.');
    await fixture.whenStable();

    const texts = input
      .getAttribute('aria-describedby')!
      .split(' ')
      .map((id) => element.querySelector(`#${id}`)!.textContent!.trim());

    expect(texts).toEqual(['Use o email da conta.', 'Informe o email.']);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(element.querySelector('[role="alert"]')).not.toBeNull();
  });
});
