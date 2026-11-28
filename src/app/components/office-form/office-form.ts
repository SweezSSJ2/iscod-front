import { Component, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OfficeService } from '../../services/office-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-office-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './office-form.html',
  styleUrl: './office-form.scss'
})
export class OfficeForm {

  private fb = inject(NonNullableFormBuilder);
  private officeService = inject(OfficeService);
  private toast = inject(ToastService);

  officeCreated = output<void>();

  form = this.fb.group({
    name: ['', [Validators.required]],
    address: ['', [Validators.required]]
  });

  loading = signal(false);

  invalid(field: 'name' | 'address'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    const { name, address } = this.form.getRawValue();

    this.officeService.createOffice({ name: name.trim(), address: address.trim() }).subscribe({
      next: () => {
        this.toast.success('Espace de coworking créé avec succès.');
        this.form.reset();
        this.loading.set(false);
        this.officeCreated.emit();
      },
      error: () => {
        this.toast.error('La création de l\'espace de coworking a échoué.');
        this.loading.set(false);
      }
    });
  }
}