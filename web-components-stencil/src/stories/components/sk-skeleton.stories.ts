import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type SkeletonStoryArgs = {
  variant: 'grid' | 'list' | 'text-block';
  width: string;
};

const buildSkeletonMarkup = (args: SkeletonStoryArgs) =>
  wrapCustomElement('sk-skeleton', joinAttributes([
    ['variant', args.variant],
    ['width', args.width],
  ]));

const defaultArgs: SkeletonStoryArgs = {
  variant: 'text-block',
  width: '100%',
};

const meta: Meta<SkeletonStoryArgs> = {
  title: 'Components/Skeleton',
  component: 'sk-skeleton',
  tags: ['autodocs'],
  parameters: defaultDocsParameters('`<sk-skeleton>` shows loading placeholders with `aria-busy="true"`.'),
  args: defaultArgs,
  argTypes: {
    variant: { control: 'select', options: ['grid', 'list', 'text-block'], ...skArgTable('Props') },
    width: { control: 'text', ...skArgTable('Props') },
  },
  render: (args) => storyStage(buildSkeletonMarkup(args), 'story-stage-clean'),
};

export default meta;

type Story = StoryObj<SkeletonStoryArgs>;

export const Default: Story = {};

export const List: Story = {
  args: { variant: 'list', width: '360px' },
};

export const Grid: Story = {
  args: { variant: 'grid', width: '480px' },
};