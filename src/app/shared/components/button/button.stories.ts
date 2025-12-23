import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { Button } from '@components/button/button';

const meta: Meta<Button> = {
  title: 'Button',
  component: Button,
  tags: ['autodocs'],
  render: args => ({
    props: args,
    template: `
      <app-button 
        ${argsToTemplate(args)}>
        Button
      </app-button>
    `
  }),
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: [
        'primary',
        'secondary'
      ],
    },
    disabled: {
      control: { type: 'boolean' },
      options: [false, true],
    }
  },
};

export default meta;
type Story = StoryObj<Button>;

export const Primary: Story = {
  args: {
    variant: 'primary'
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary'
  },
};

export const Disabled: Story = {
  args: {
    ...Primary.args,
    disabled: true
  },
};

export const Link: Story = {
  args: {
    ...Primary.args,
    type: 'link'
  },
};
