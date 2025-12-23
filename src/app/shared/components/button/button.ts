import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);
  type = input<'button' | 'link'>('button');
}
