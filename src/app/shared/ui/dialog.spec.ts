import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppDialog, DialogFrame } from './dialog';

@Component({
  imports: [DialogFrame],
  template: `<app-dialog-frame heading="teste"><input /></app-dialog-frame>`,
})
class TestDialog {}

describe('AppDialog', () => {
  let opener: HTMLButtonElement;

  beforeEach(() => {
    opener = document.body.appendChild(document.createElement('button'));
    opener.focus();
  });

  afterEach(() => opener.remove());

  async function open() {
    const ref = TestBed.inject(AppDialog).open(TestDialog);
    await settle();
    return { ref, container: document.querySelector<HTMLElement>('[role="dialog"]')! };
  }

  async function settle(): Promise<void> {
    TestBed.tick();
    await new Promise((resolve) => setTimeout(resolve));
    TestBed.tick();
  }

  it('usa o titulo como nome da janela e leva o foco para dentro', async () => {
    const { ref, container } = await open();
    const titleId = container.getAttribute('aria-labelledby')!;

    expect(document.getElementById(titleId)!.textContent).toContain('teste');
    expect(container.getAttribute('aria-modal')).toBe('true');
    expect(container.contains(document.activeElement)).toBe(true);
    ref.close();
  });

  it('fecha com Esc e devolve o foco a quem abriu', async () => {
    await open();

    document.body.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }),
    );
    await settle();

    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('fecha pelo botao Fechar', async () => {
    const { container } = await open();

    container.querySelector<HTMLButtonElement>('[aria-label="Fechar"]')!.click();
    await settle();

    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });
});
