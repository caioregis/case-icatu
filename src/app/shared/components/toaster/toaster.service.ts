import { Injectable, signal } from '@angular/core';
import { Toast, ToastType } from './toaster.model';

@Injectable({ providedIn: 'root' })
export class ToasterService {
  private toasts = signal<Toast[]>([]);
  private id = 0;

  toasts$ = this.toasts.asReadonly();

  show(message: string, type: ToastType = 'info', duration = 3000) {
    const toast: Toast = {
      id: ++this.id,
      message,
      type,
      duration
    };

    this.toasts.update(toasts => [...toasts, toast]);

    setTimeout(() => this.remove(toast.id), duration);
  }

  remove(id: number) {
    this.toasts.update(toasts => toasts.filter(toast => toast.id !== id));
  }
}
