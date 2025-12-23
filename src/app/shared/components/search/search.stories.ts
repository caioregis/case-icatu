import { type Meta, type StoryObj } from '@storybook/angular';

import { Search } from './search';

const meta: Meta<Search> = {
  title: 'Search',
  component: Search,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Search>;

export const Example: Story = {};

