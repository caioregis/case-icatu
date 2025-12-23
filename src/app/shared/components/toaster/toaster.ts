import { Component, inject } from '@angular/core';
import { ToasterService } from './toaster.service';

@Component({
  selector: 'app-toaster',
  templateUrl: './toaster.html',
  styleUrl: './toaster.scss',
})
export class Toaster {
  toasterService = inject(ToasterService);
  toasts$ = this.toasterService.toasts$;

  remove(id: number) {
    this.toasterService.remove(id);
  }
}