import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    label: 'Click Me',
    onClick: () => alert('Button clicked!'),
  },
};

export const WithCustomLabel: Story = {
  args: {
    label: 'Submit',
    onClick: () => alert('Submitted!'),
  },
};
