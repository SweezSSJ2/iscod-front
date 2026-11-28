import { Component, computed, inject } from '@angular/core';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-toast',
  standalone: true,
  templateUrl: './toast.html',
  styleUrl: './toast.scss'
})
export class Toast {

  private toastService = inject(ToastService);

  polite = computed(() => this.toastService.toasts().filter(t => t.type !== 'error'));
  assertive = computed(() => this.toastService.toasts().filter(t => t.type === 'error'));

  dismiss(id: number): void {
    this.toastService.dismiss(id);
  }
}