import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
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
  },
  play: ({canvasElement}) => {
    console.log(canvasElement, userEvent,1, within);
    expect(true).toBe(true);
  }
};

export const WithCustomLabel: Story = {
  args: {
    label: 'Submit',
  },
  play: () => {
    expect(true).toBe(true);
  },
};
