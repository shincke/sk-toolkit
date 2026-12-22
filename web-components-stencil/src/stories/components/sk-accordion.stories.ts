import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type AccordionStoryArgs = {
  label: string;
  open: boolean;
  disabled: boolean;
  body: string;
  skToggle?: never;
  defaultSlot?: never;
  triggerPart?: never;
  panelPart?: never;
};

const buildAccordionMarkup = (args: AccordionStoryArgs) => {
  const attributes = joinAttributes([
    ['label', args.label],
    ['open', args.open],
    ['disabled', args.disabled],
  ]);

  return wrapCustomElement('sk-accordion', attributes, `<sk-text size="md">${args.body}</sk-text>`);
};

const defaultArgs: AccordionStoryArgs = {
  label: 'Technical specs',
  open: false,
  disabled: false,
  body: 'Pressing: Japan, 1984. Condition: VG+ / VG+. Obi included.',
};

const meta: Meta<AccordionStoryArgs> = {
  title: 'Components/Accordion',
  component: 'sk-accordion',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters(
      '`<sk-accordion>` is a single disclosure row. Stack several for a list of collapsible sections; listen to `skToggle` to keep only one open.',
    ),
    actions: { handles: ['skToggle'] },
  },
  args: defaultArgs,
  argTypes: {
    label: { control: 'text', ...skArgTable('Props') },
    open: { control: 'boolean', ...skArgTable('Props') },
    disabled: { control: 'boolean', ...skArgTable('Props') },
    body: { control: 'text', ...skArgTable('Story Controls') },
    skToggle: {
      name: 'skToggle',
      description: 'Emitted after the user toggles the row. Detail: `{ open: boolean }`.',
      control: false,
      table: { category: 'Events', type: { summary: 'CustomEvent<{ open: boolean }>' } },
    },
    defaultSlot: {
      name: 'default',
      description: 'Collapsible content.',
      control: false,
      table: { category: 'Slots' },
    },
    triggerPart: {
      name: 'trigger',
      description: 'The button that toggles the content.',
      control: false,
      table: { category: 'CSS Shadow Parts' },
    },
    panelPart: {
      name: 'panel',
      description: 'The container of the collapsible content.',
      control: false,
      table: { category: 'CSS Shadow Parts' },
    },
  },
  render: (args) => storyStage(buildAccordionMarkup(args), 'story-stage-clean'),
};

export default meta;

type Story = StoryObj<AccordionStoryArgs>;

export const Default: Story = {
  parameters: {
    docs: { source: { code: buildAccordionMarkup(defaultArgs) } },
  },
};

export const Open: Story = {
  args: { open: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
