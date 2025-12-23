import { type Meta, type StoryObj } from '@storybook/angular';

import { Loader } from './loader';

const meta: Meta<Loader> = {
  title: 'Loader',
  component: Loader,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Loader>;

export const Example: Story = {};

