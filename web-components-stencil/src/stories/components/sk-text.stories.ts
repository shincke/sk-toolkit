import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type TextStoryArgs = {
  size: 'lg' | 'md' | 'sm';
  align: 'left' | 'center';
  text: string;
};

const buildTextMarkup = (args: TextStoryArgs) =>
  wrapCustomElement('sk-text', joinAttributes([
    ['size', args.size],
    ['align', args.align],
  ]), args.text);

const defaultArgs: TextStoryArgs = {
  size: 'md',
  align: 'left',
  text: 'Body text for descriptions and supporting copy.',
};

const meta: Meta<TextStoryArgs> = {
  title: 'Components/Text',
  component: 'sk-text',
  tags: ['autodocs'],
  parameters: defaultDocsParameters('`<sk-text>` renders body copy at different sizes.'),
  args: defaultArgs,
  argTypes: {
    size: { control: 'select', options: ['lg', 'md', 'sm'], ...skArgTable('Props') },
    align: { control: 'select', options: ['left', 'center'], ...skArgTable('Props') },
    text: { control: 'text', ...skArgTable('Story Controls') },
  },
  render: (args) => storyStage(buildTextMarkup(args)),
};

export default meta;

type Story = StoryObj<TextStoryArgs>;

export const Default: Story = {};