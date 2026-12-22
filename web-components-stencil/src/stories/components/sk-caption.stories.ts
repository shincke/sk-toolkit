import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type CaptionStoryArgs = {
  align: 'left' | 'center' | 'right';
  text: string;
};

const buildCaptionMarkup = (args: CaptionStoryArgs) =>
  wrapCustomElement('sk-caption', joinAttributes([['align', args.align]]), args.text);

const defaultArgs: CaptionStoryArgs = {
  align: 'left',
  text: 'Supporting caption text',
};

const meta: Meta<CaptionStoryArgs> = {
  title: 'Components/Caption',
  component: 'sk-caption',
  tags: ['autodocs'],
  parameters: defaultDocsParameters('`<sk-caption>` renders secondary text with optional alignment.'),
  args: defaultArgs,
  argTypes: {
    align: { control: 'select', options: ['left', 'center', 'right'], ...skArgTable('Props') },
    text: { control: 'text', description: 'Slot content for the story canvas.', ...skArgTable('Story Controls') },
  },
  render: (args) => storyStage(buildCaptionMarkup(args)),
};

export default meta;

type Story = StoryObj<CaptionStoryArgs>;

export const Default: Story = {
  parameters: { docs: { source: { code: buildCaptionMarkup(defaultArgs) } } },
};

export const Centered: Story = {
  args: { align: 'center', text: 'Centered caption' },
};