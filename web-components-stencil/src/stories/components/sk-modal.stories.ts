import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type ModalStoryArgs = {
  open: boolean;
  heading: string;
  placement: 'center' | 'top';
  width: number;
  closeOnBackdrop: boolean;
  skClose?: never;
  defaultSlot?: never;
  headerSlot?: never;
  footerSlot?: never;
  panelPart?: never;
};

const buildModalMarkup = (args: ModalStoryArgs) => {
  const attributes = joinAttributes([
    ['open', args.open],
    ['heading', args.heading],
    ['placement', args.placement],
    ['width', args.width],
    ['close-on-backdrop', args.closeOnBackdrop ? undefined : 'false'],
  ]);

  return wrapCustomElement(
    'sk-modal',
    attributes,
    `<div style="padding:24px;display:grid;gap:16px;">
      <sk-text size="md">Modal body with focus trap, Escape-to-close and focus restore.</sk-text>
      <sk-input label="Search" placeholder="Search records" autofocus></sk-input>
    </div>
    <div slot="footer" style="padding:16px 24px;">
      <sk-button full-width>Confirm</sk-button>
    </div>`,
  );
};

const defaultArgs: ModalStoryArgs = {
  open: true,
  heading: 'Menu',
  placement: 'center',
  width: 480,
  closeOnBackdrop: true,
};

const meta: Meta<ModalStoryArgs> = {
  title: 'Components/Modal',
  component: 'sk-modal',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters(
      '`<sk-modal>` is a dialog over a blurred backdrop. It traps focus, closes on Escape or backdrop click and restores focus to the previously focused element. Put `autofocus` on the element that should get focus first.',
    ),
    actions: { handles: ['skClose'] },
    layout: 'fullscreen',
  },
  args: defaultArgs,
  argTypes: {
    open: { control: 'boolean', ...skArgTable('Props') },
    heading: { control: 'text', ...skArgTable('Props') },
    placement: { control: 'select', options: ['center', 'top'], ...skArgTable('Props') },
    width: { control: 'number', ...skArgTable('Props') },
    closeOnBackdrop: { control: 'boolean', name: 'close-on-backdrop', ...skArgTable('Props') },
    skClose: {
      name: 'skClose',
      description: 'Emitted when the user dismisses the modal (close button, Escape, or backdrop click).',
      control: false,
      table: { category: 'Events', type: { summary: 'CustomEvent<void>' } },
    },
    defaultSlot: { name: 'default', description: 'Modal body content.', control: false, table: { category: 'Slots' } },
    headerSlot: { name: 'header', description: 'Replaces the built-in heading row.', control: false, table: { category: 'Slots' } },
    footerSlot: { name: 'footer', description: 'Optional footer content.', control: false, table: { category: 'Slots' } },
    panelPart: { name: 'panel', description: 'The dialog panel.', control: false, table: { category: 'CSS Shadow Parts' } },
  },
  render: (args) => storyStage(buildModalMarkup(args), 'story-stage-clean'),
};

export default meta;

type Story = StoryObj<ModalStoryArgs>;

export const Default: Story = {
  parameters: {
    docs: { source: { code: buildModalMarkup(defaultArgs) } },
  },
};

export const TopAligned: Story = {
  args: { placement: 'top', width: 455 },
};
