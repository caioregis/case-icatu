import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Button } from '@components/button/button';

@Component({
  selector: 'app-not-found',
  imports: [Button],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {
  private router = inject(Router);

  goHome() {
    this.router.navigate(['/']);
  }
}
