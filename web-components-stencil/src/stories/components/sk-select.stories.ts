import type { Meta, StoryObj } from '@storybook/web-components';

import {
  defaultDocsParameters,
  joinAttributes,
  skArgTable,
  storyStage,
  wrapCustomElement,
} from '../storybook-helpers';

type SelectStoryArgs = {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  options: string;
  disabled: boolean;
  required: boolean;
  accessibleLabel?: string;
};

const buildSelectMarkup = (args: SelectStoryArgs) => {
  const attributes = joinAttributes([
    ['name', args.name],
    ['label', args.label],
    ['placeholder', args.placeholder],
    ['value', args.value],
    ['options', args.options],
    ['disabled', args.disabled],
    ['required', args.required],
    ['aria-label', args.accessibleLabel],
  ]);

  return wrapCustomElement('sk-select', attributes);
};

const defaultArgs: SelectStoryArgs = {
  name: 'city',
  label: 'City',
  placeholder: 'Select a city',
  value: '',
  options: 'Tokyo,Osaka,Kyoto',
  disabled: false,
  required: false,
};

const meta: Meta<SelectStoryArgs> = {
  title: 'Components/Select',
  component: 'sk-select',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters('`<sk-select>` is a form-associated dropdown with parsed `options` and native select semantics.'),
    actions: { handles: ['skChange', 'skInput', 'skFocus', 'skBlur'] },
  },
  args: defaultArgs,
  argTypes: {
    name: { control: 'text', ...skArgTable('Props') },
    label: { control: 'text', ...skArgTable('Props') },
    placeholder: { control: 'text', ...skArgTable('Props') },
    value: { control: 'text', description: 'Selected option value.', ...skArgTable('Props') },
    options: { control: 'text', description: 'Comma-separated or JSON array string.', ...skArgTable('Props') },
    disabled: { control: 'boolean', ...skArgTable('Props') },
    required: { control: 'boolean', ...skArgTable('Props') },
    accessibleLabel: { control: 'text', name: 'aria-label', ...skArgTable('Props') },
  },
  render: (args) => storyStage(buildSelectMarkup(args), 'story-stage-clean story-stage-centered'),
};

export default meta;

type Story = StoryObj<SelectStoryArgs>;

export const Default: Story = {
  parameters: { docs: { source: { code: buildSelectMarkup(defaultArgs) } } },
};

export const WithValue: Story = {
  args: { value: 'Osaka' },
};

export const Disabled: Story = {
  args: { disabled: true },
};