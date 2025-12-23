import { type Meta, type StoryObj } from '@storybook/angular';
import { Pagination } from './pagination';
import { signal } from '@angular/core';

const meta: Meta<Pagination> = {
  title: 'Pagination',
  component: Pagination,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Pagination>;

export const Example: Story = {
  
  render: (args) => {
    const currentPage = signal(1);

    const pageChanged = ({page}: {page: number, pageSize: number}) => {
      currentPage.update(() => page);
    }

    return {
      props: { ...args, currentPage, pageChanged },
      template: `<app-pagination 
        [currentPage]="currentPage()"
        [total]="500"
        (pageChanged)="pageChanged($event)">
      </app-pagination>`
    }
  },
  args: {
    currentPage: 1,
    total: 500,
  },
};

