import { Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WorkspaceService } from '../../services/workspace-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-workspace-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './workspace-form.html',
  styleUrl: './workspace-form.scss'
})
export class WorkspaceForm {

  private fb = inject(NonNullableFormBuilder);
  private workspaceService = inject(WorkspaceService);
  private toast = inject(ToastService);

  officeId = input.required<string>();
  workspaceCreated = output<void>();

  form = this.fb.group({
    code: ['', [Validators.required]],
    name: ['', [Validators.required]],
    capacity: [1, [Validators.required, Validators.min(1)]]
  });

  loading = signal(false);

  invalid(field: 'code' | 'name' | 'capacity'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    const { code, name, capacity } = this.form.getRawValue();

    this.workspaceService.createWorkspace(this.officeId(), {
      code,
      name: name.trim(),
      capacity
    }).subscribe({
      next: () => {
        this.toast.success('Zone créée avec succès.');
        this.form.reset({ code: '', name: '', capacity: 1 });
        this.loading.set(false);
        this.workspaceCreated.emit();
      },
      error: () => {
        this.toast.error('La création de la zone a échoué. Vérifiez que son code n\'est pas déjà utilisé.');
        this.loading.set(false);
      }
    });
  }
}