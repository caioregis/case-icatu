import { Meta } from '@storybook/angular';

export default {
  title: 'Design Tokens/Colors'
} as Meta;

export const Colors = () => ({
  template: `
    <div style="display:grid; gap:16px;">
      <div style="background:#e50914; padding:16px;">Primary</div>
      <div style="background:#141414; padding:16px;">Background</div>
      <div style="background:#b3b3b3; padding:16px;">Text Secondary</div>
    </div>
  `
});
