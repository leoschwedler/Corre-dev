import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { Component, InjectionToken, Injectable, inject, input } from '@angular/core';
import { uniqueId } from './unique-id';

const DIALOG_TITLE_ID = new InjectionToken<string>('DIALOG_TITLE_ID');

/**
 * Abre janelas com o CDK, que prende o foco, fecha com Esc, devolve o foco
 * a quem abriu e centraliza na area visivel.
 */
@Injectable({ providedIn: 'root' })
export class AppDialog {
  private readonly dialog = inject(Dialog);

  open<Result = unknown, Data = unknown>(
    component: ComponentType<unknown>,
    data?: Data,
  ): DialogRef<Result> {
    const titleId = uniqueId('dialog-title');
    return this.dialog.open<Result, Data>(component, {
      data,
      ariaLabelledBy: titleId,
      ariaModal: true,
      autoFocus: 'first-tabbable',
      restoreFocus: true,
      backdropClass: 'app-dialog-backdrop',
      panelClass: 'app-dialog-panel',
      maxHeight: 'calc(100dvh - 2rem)',
      providers: [{ provide: DIALOG_TITLE_ID, useValue: titleId }],
    });
  }
}

/**
 * Moldura da janela. O corpo e o conteudo projetado; os botoes do rodape
 * levam o atributo `dialogActions`.
 */
@Component({
  selector: 'app-dialog-frame',
  template: `
    <header>
      <h2 [id]="titleId">❯ {{ heading() }}</h2>
      <button type="button" class="btn btn-ghost" aria-label="Fechar" (click)="ref.close()">
        ×
      </button>
    </header>
    <div class="body"><ng-content /></div>
    <footer><ng-content select="[dialogActions]" /></footer>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-height: calc(100dvh - 2rem);
      overflow: hidden;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-surface);
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: var(--color-surface-bar);
    }
    header {
      justify-content: space-between;
      padding: var(--space-1) var(--space-2) var(--space-1) var(--space-4);
      border-bottom: 1px solid var(--color-border);
    }
    h2 {
      font: 700 var(--text-sm) / 1.5 var(--font-mono);
      letter-spacing: 0;
      color: var(--color-accent);
    }
    .body {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      min-height: 0;
      overflow-y: auto;
      padding: var(--space-5);
    }
    footer {
      flex-wrap: wrap;
      justify-content: flex-end;
      padding: var(--space-3) var(--space-4);
      border-top: 1px solid var(--color-border);
    }
    footer:empty {
      display: none;
    }
  `,
})
export class DialogFrame {
  readonly heading = input.required<string>();

  protected readonly ref = inject(DialogRef);
  protected readonly titleId = inject(DIALOG_TITLE_ID);
}
