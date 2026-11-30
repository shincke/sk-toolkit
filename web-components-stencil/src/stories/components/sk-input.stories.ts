import type { Meta, StoryObj } from '@storybook/web-components';

import { INPUT_TYPE_DEFAULT, type InputType } from '../../components/sk-input/sk-input.types';
import {
  defaultDocsParameters,
  joinAttributes,
  skArgTable,
  storyStage,
  wrapCustomElement,
} from '../storybook-helpers';

const typeOptions: InputType[] = ['text', 'email', 'password', 'number', 'search', 'tel', 'url'];

type InputStoryArgs = {
  name: string;
  value: string;
  label: string;
  placeholder: string;
  hint: string;
  error: string;
  type: InputType;
  disabled: boolean;
  required: boolean;
  readonly: boolean;
  accessibleLabel?: string;
};

const buildInputMarkup = (args: InputStoryArgs) => {
  const attributes = joinAttributes([
    ['name', args.name],
    ['value', args.value],
    ['label', args.label],
    ['placeholder', args.placeholder],
    ['hint', args.hint],
    ['error', args.error],
    ['type', args.type],
    ['disabled', args.disabled],
    ['required', args.required],
    ['readonly', args.readonly],
    ['aria-label', args.accessibleLabel],
  ]);

  return wrapCustomElement('sk-input', attributes);
};

const defaultArgs: InputStoryArgs = {
  name: 'username',
  value: '',
  label: 'Username',
  placeholder: 'Enter username',
  hint: '',
  error: '',
  type: INPUT_TYPE_DEFAULT,
  disabled: false,
  required: false,
  readonly: false,
};

const meta: Meta<InputStoryArgs> = {
  title: 'Components/Input',
  component: 'sk-input',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters(
      '`<sk-input>` is a form-associated text field with label, hint, error messaging, and `getInputReference()`.',
    ),
    actions: { handles: ['skChange', 'skInput', 'skFocus', 'skBlur'] },
  },
  args: defaultArgs,
  argTypes: {
    name: { control: 'text', description: 'Form field name.', ...skArgTable('Props') },
    value: { control: 'text', description: 'Current input value.', ...skArgTable('Props') },
    label: { control: 'text', description: 'Visible label.', ...skArgTable('Props') },
    placeholder: { control: 'text', ...skArgTable('Props') },
    hint: { control: 'text', description: 'Helper text below the field.', ...skArgTable('Props') },
    error: { control: 'text', description: 'Error message (also sets invalid state).', ...skArgTable('Props') },
    type: { control: 'select', options: typeOptions, ...skArgTable('Props') },
    disabled: { control: 'boolean', ...skArgTable('Props') },
    required: { control: 'boolean', ...skArgTable('Props') },
    readonly: { control: 'boolean', ...skArgTable('Props') },
    accessibleLabel: { control: 'text', name: 'aria-label', ...skArgTable('Props') },
  },
  render: (args) => storyStage(buildInputMarkup(args), 'story-stage-clean story-stage-centered'),
};

export default meta;

type Story = StoryObj<InputStoryArgs>;

export const Default: Story = {
  parameters: { docs: { source: { code: buildInputMarkup(defaultArgs) } } },
};

export const WithHint: Story = {
  args: {
    type: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    hint: "We'll never share your email.",
    name: 'email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    value: 'short',
    error: 'Password must be at least 8 characters.',
    name: 'password',
  },
};

export const Disabled: Story = {
  args: { value: 'Cannot edit', disabled: true },
};