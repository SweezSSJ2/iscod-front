import { Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ComputerService } from '../../services/computer-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-computer-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './computer-form.html',
  styleUrl: './computer-form.scss'
})
export class ComputerForm {

  private fb = inject(NonNullableFormBuilder);
  private computerService = inject(ComputerService);
  private toast = inject(ToastService);

  workspaceId = input.required<string>();
  computerCreated = output<void>();

  form = this.fb.group({
    name: ['', [Validators.required]]
  });

  loading = signal(false);

  get nameInvalid(): boolean {
    const control = this.form.controls.name;
    return control.invalid && (control.touched || control.dirty);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    this.computerService.createComputer({
      name: this.form.controls.name.value.trim(),
      workspaceId: this.workspaceId()
    }).subscribe({
      next: () => {
        this.toast.success('Poste créé avec succès.');
        this.form.reset();
        this.loading.set(false);
        this.computerCreated.emit();
      },
      error: () => {
        this.toast.error('La création du poste a échoué.');
        this.loading.set(false);
      }
    });
  }
}