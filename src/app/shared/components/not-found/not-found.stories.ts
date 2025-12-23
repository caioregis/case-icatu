import { type Meta, type StoryObj } from '@storybook/angular';

import { NotFound } from './not-found';

const meta: Meta<NotFound> = {
  title: 'NotFound',
  component: NotFound,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<NotFound>;

export const Example: Story = {};

