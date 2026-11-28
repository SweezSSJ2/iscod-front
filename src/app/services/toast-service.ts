import { Injectable, signal } from '@angular/core';
import { Toast, ToastType } from '../models/toast.model';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  private nextId = 0;
  private readonly _toasts = signal<Toast[]>([]);

  readonly toasts = this._toasts.asReadonly();

  success(message: string): void {
    this.show('success', message, 5000);
  }

  info(message: string): void {
    this.show('info', message, 5000);
  }

  error(message: string): void {
    this.show('error', message);
  }

  dismiss(id: number): void {
    this._toasts.update(list => list.filter(toast => toast.id !== id));
  }

  private show(type: ToastType, message: string, durationMs?: number): void {
    const id = this.nextId++;

    this._toasts.update(list => [...list, { id, type, message }].slice(-4));

    if (durationMs) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
  }
}