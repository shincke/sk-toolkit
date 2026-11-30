import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type HeadingStoryArgs = {
  size: 'display' | 'lg' | 'md' | 'sm';
  align: 'left' | 'center';
  text: string;
};

const buildHeadingMarkup = (args: HeadingStoryArgs) =>
  wrapCustomElement('sk-heading', joinAttributes([
    ['size', args.size],
    ['align', args.align],
  ]), args.text);

const defaultArgs: HeadingStoryArgs = {
  size: 'md',
  align: 'left',
  text: 'Section heading',
};

const meta: Meta<HeadingStoryArgs> = {
  title: 'Components/Heading',
  component: 'sk-heading',
  tags: ['autodocs'],
  parameters: defaultDocsParameters('`<sk-heading>` maps `size` to semantic heading levels.'),
  args: defaultArgs,
  argTypes: {
    size: { control: 'select', options: ['display', 'lg', 'md', 'sm'], ...skArgTable('Props') },
    align: { control: 'select', options: ['left', 'center'], ...skArgTable('Props') },
    text: { control: 'text', ...skArgTable('Story Controls') },
  },
  render: (args) => storyStage(buildHeadingMarkup(args)),
};

export default meta;

type Story = StoryObj<HeadingStoryArgs>;

export const Default: Story = {};

export const Display: Story = {
  args: { size: 'display', text: 'Display heading' },
};