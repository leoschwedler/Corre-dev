import { DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { DialogFrame } from '../../shared/ui/dialog';
import { Field, FieldControl } from '../../shared/ui/field';

@Component({
  selector: 'app-demo-dialog',
  imports: [DialogFrame, Field, FieldControl],
  template: `
    <app-dialog-frame heading="janela de exemplo">
      <app-field label="descrição" optional>
        <input appFieldControl type="text" />
      </app-field>
      <button dialogActions type="button" class="btn" (click)="ref.close()">cancelar</button>
      <button dialogActions type="button" class="btn btn-primary" (click)="ref.close()">
        salvar
      </button>
    </app-dialog-frame>
  `,
})
export class DemoDialog {
  protected readonly ref = inject(DialogRef);
}
