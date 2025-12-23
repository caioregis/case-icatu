import { type Meta, type StoryObj } from '@storybook/angular';

import { Tag } from './tag';

const meta: Meta<Tag> = {
  title: 'Tag',
  component: Tag,
  tags: ['autodocs'],
  render: args => ({
    args,
    template: `<app-tag>Tag</app-tag>`
  })
};

export default meta;
type Story = StoryObj<Tag>;

export const Example: Story = {};

