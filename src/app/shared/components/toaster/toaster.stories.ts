import { Component, inject, input } from '@angular/core';
import { Button } from '@components/button/button';
import { type Meta, type StoryObj } from '@storybook/angular';
import { Toaster } from './toaster';
import { ToasterService } from './toaster.service';

@Component({
  selector: 'app-toast-wrapper',
  template: `
    <app-button variant="secondary" (click)="show()">Show Success Toast</app-button>
    <app-toaster></app-toaster>
  `,
  imports: [Button, Toaster],
  styles: ['app-button { margin: 5px; }'],
})
export class ToastWrapperComponent {
  type = input<'success' | 'info' | 'warning' | 'error'>('success')
  private toastService = inject(ToasterService)
  
  show() {
    this.toastService.show(`${this.type()} message!`, this.type());
  }
}

const meta: Meta<ToastWrapperComponent> = {
  title: 'Toaster',
  component: ToastWrapperComponent,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: [
        'success',
        'info',
        'warning',
        'error'
      ]
    }
  }
};

export default meta;
type Story = StoryObj<ToastWrapperComponent>;

export const Success: Story = {
  args: {
    type: 'success'
  },
};

export const Info: Story = {
  args: {
    type: 'info'
  }
};

export const Warning: Story = {
  args: {
    type: 'warning'
  }
};

export const Error: Story = {
  args: {
    type: 'error'
  }
};
