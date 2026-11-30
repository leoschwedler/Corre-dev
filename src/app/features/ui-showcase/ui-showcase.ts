import { Component, inject, signal } from '@angular/core';
import { FormField, email, form, required } from '@angular/forms/signals';
import { Checkbox } from '../../shared/ui/checkbox';
import { AppDialog } from '../../shared/ui/dialog';
import { Field, FieldControl } from '../../shared/ui/field';
import { ProgressBar } from '../../shared/ui/progress-bar';
import { Segmented } from '../../shared/ui/segmented';
import { StatCard } from '../../shared/ui/stat-card';
import { DemoDialog } from './demo-dialog';

/** Vitrine dos componentes base. So existe em desenvolvimento. */
@Component({
  selector: 'app-ui-showcase',
  imports: [Checkbox, Field, FieldControl, FormField, ProgressBar, Segmented, StatCard],
  templateUrl: './ui-showcase.html',
  styleUrl: './ui-showcase.css',
})
export class UiShowcase {
  private readonly dialog = inject(AppDialog);

  protected readonly model = signal({ email: '', priority: 'media', done: false });
  protected readonly form = form(this.model, (path) => {
    required(path.email, { message: 'Informe o email.' });
    email(path.email, { message: 'Esse email não parece válido.' });
  });

  protected readonly priorities = [
    { value: 'alta', label: 'Alta' },
    { value: 'media', label: 'Média' },
    { value: 'baixa', label: 'Baixa' },
  ];

  protected emailError(): string {
    const field = this.form.email();
    return field.touched() ? (field.errors()[0]?.message ?? '') : '';
  }

  protected openDialog(): void {
    this.dialog.open(DemoDialog);
  }
}
