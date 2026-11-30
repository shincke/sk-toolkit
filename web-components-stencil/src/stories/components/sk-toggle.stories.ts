import type { Meta, StoryObj } from '@storybook/web-components';

import { TOGGLE_FORM_VALUE_DEFAULT } from '../../components/sk-toggle/sk-toggle.types';
import {
  defaultDocsParameters,
  joinAttributes,
  skArgTable,
  storyStage,
  wrapCustomElement,
} from '../storybook-helpers';

type ToggleStoryArgs = {
  name: string;
  label: string;
  checked: boolean;
  disabled: boolean;
  formValue: string;
  accessibleLabel?: string;
};

const buildToggleMarkup = (args: ToggleStoryArgs) => {
  const attributes = joinAttributes([
    ['name', args.name],
    ['label', args.label],
    ['checked', args.checked],
    ['disabled', args.disabled],
    ['form-value', args.formValue],
    ['aria-label', args.accessibleLabel],
  ]);

  return wrapCustomElement('sk-toggle', attributes);
};

const defaultArgs: ToggleStoryArgs = {
  name: 'darkMode',
  label: 'Dark mode',
  checked: false,
  disabled: false,
  formValue: TOGGLE_FORM_VALUE_DEFAULT,
};

const meta: Meta<ToggleStoryArgs> = {
  title: 'Components/Toggle',
  component: 'sk-toggle',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters('`<sk-toggle>` is a form-associated switch with a hidden checkbox for form submission.'),
    actions: { handles: ['skChange', 'skFocus', 'skBlur'] },
  },
  args: defaultArgs,
  argTypes: {
    name: { control: 'text', ...skArgTable('Props') },
    label: { control: 'text', ...skArgTable('Props') },
    checked: { control: 'boolean', ...skArgTable('Props') },
    disabled: { control: 'boolean', ...skArgTable('Props') },
    formValue: { control: 'text', name: 'form-value', description: 'Submitted value when checked.', ...skArgTable('Props') },
    accessibleLabel: { control: 'text', name: 'aria-label', ...skArgTable('Props') },
  },
  render: (args) => storyStage(buildToggleMarkup(args), 'story-stage-clean story-stage-centered'),
};

export default meta;

type Story = StoryObj<ToggleStoryArgs>;

export const Default: Story = {
  parameters: { docs: { source: { code: buildToggleMarkup(defaultArgs) } } },
};

export const Checked: Story = {
  args: { checked: true },
};

export const Disabled: Story = {
  args: { disabled: true, checked: true },
};