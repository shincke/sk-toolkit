import type { Meta, StoryObj } from '@storybook/web-components';

import { storyPage, storySection, storyStack } from '../storybook-helpers';

const meta: Meta = {
  title: 'Patterns/Form',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Form-associated controls (`sk-input`, `sk-select`, `sk-toggle`) sync values through `ElementInternals` and appear in `FormData` on submit. Use `getInputReference()` or `setFocus()` / `setBlur()` for programmatic focus.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Registration: Story = {
  render: () =>
    storyPage(
      storySection(
        'Fields',
        storyStack(
          `<form style="display:grid; gap:16px; max-width:420px;">
  <sk-input name="username" label="Username" placeholder="jane" required></sk-input>
  <sk-input name="email" type="email" label="Email" placeholder="jane@example.com" hint="Used for account recovery"></sk-input>
  <sk-select name="city" label="City" options="Tokyo,Osaka,Kyoto" placeholder="Pick a city"></sk-select>
  <sk-toggle name="newsletter" label="Subscribe to updates"></sk-toggle>
  <div style="display:flex; gap:8px;">
    <sk-button type="submit" variant="primary">Submit</sk-button>
    <sk-button type="reset" variant="secondary">Reset</sk-button>
  </div>
</form>`,
        ),
      ),
    ),
};