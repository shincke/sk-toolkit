import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type CardStoryArgs = {
  cardTitle: string;
  subtitle: string;
  variant: 'default' | 'image' | 'selected';
  selected: boolean;
  interactive: boolean;
  imageSrc: string;
  imageAlt: string;
  body: string;
};

const buildCardMarkup = (args: CardStoryArgs) => {
  const attributes = joinAttributes([
    ['title', args.cardTitle],
    ['subtitle', args.subtitle],
    ['variant', args.variant],
    ['selected', args.selected],
    ['interactive', args.interactive ? undefined : 'false'],
    ['image-src', args.imageSrc],
    ['image-alt', args.imageAlt],
  ]);

  return wrapCustomElement('sk-card', attributes, args.body);
};

const defaultArgs: CardStoryArgs = {
  cardTitle: 'Record title',
  subtitle: 'Updated 2 hours ago',
  variant: 'default',
  selected: false,
  interactive: true,
  imageSrc: '',
  imageAlt: '',
  body: 'Card body content placed in the default slot.',
};

const meta: Meta<CardStoryArgs> = {
  title: 'Components/Card',
  component: 'sk-card',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters('`<sk-card>` groups content with optional imagery and selection.'),
    actions: { handles: ['skClick'] },
  },
  args: defaultArgs,
  argTypes: {
    cardTitle: { control: 'text', name: 'title', ...skArgTable('Props') },
    subtitle: { control: 'text', ...skArgTable('Props') },
    variant: { control: 'select', options: ['default', 'image', 'selected'], ...skArgTable('Props') },
    selected: { control: 'boolean', ...skArgTable('Props') },
    interactive: {
      control: 'boolean',
      description: 'When false the card is purely informational: no button role, pointer cursor, or hover lift, so it can hold links and buttons.',
      ...skArgTable('Props'),
    },
    imageSrc: { control: 'text', name: 'image-src', ...skArgTable('Props') },
    imageAlt: { control: 'text', name: 'image-alt', ...skArgTable('Props') },
    body: { control: 'text', ...skArgTable('Story Controls') },
  },
  render: (args) => storyStage(buildCardMarkup(args), 'story-stage-clean'),
};

export default meta;

type Story = StoryObj<CardStoryArgs>;

export const Default: Story = {};

export const ImageVariant: Story = {
  args: {
    variant: 'image',
    cardTitle: 'Vehicle',
    subtitle: 'AMG Line',
    imageAlt: 'Vehicle placeholder',
    body: '',
  },
};

export const Informational: Story = {
  args: {
    interactive: false,
    cardTitle: 'Informational card',
    subtitle: 'Not clickable',
    body: 'Use interactive="false" when the card only presents content and hosts its own links or buttons.',
  },
};
