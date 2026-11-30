import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyStage, wrapCustomElement } from '../storybook-helpers';

type DrawerStoryArgs = {
  open: boolean;
  drawerTitle: string;
  type: 'selection' | 'profile-logged-in' | 'profile-logged-out';
  isMobile: boolean;
  width: number;
};

const buildDrawerMarkup = (args: DrawerStoryArgs) => {
  const attributes = joinAttributes([
    ['open', args.open],
    ['title', args.drawerTitle],
    ['type', args.type],
    ['is-mobile', args.isMobile],
    ['width', args.width],
  ]);

  return wrapCustomElement(
    'sk-drawer',
    attributes,
    `<p style="margin:0;">Drawer body with focus trap and Escape-to-close.</p>`,
  );
};

const defaultArgs: DrawerStoryArgs = {
  open: true,
  drawerTitle: 'Filters',
  type: 'selection',
  isMobile: false,
  width: 400,
};

const meta: Meta<DrawerStoryArgs> = {
  title: 'Components/Drawer',
  component: 'sk-drawer',
  tags: ['autodocs'],
  parameters: {
    ...defaultDocsParameters('`<sk-drawer>` is an overlay panel that restores focus to the previously focused element on close.'),
    actions: { handles: ['skClose'] },
    layout: 'fullscreen',
  },
  args: defaultArgs,
  argTypes: {
    open: { control: 'boolean', ...skArgTable('Props') },
    drawerTitle: { control: 'text', name: 'title', ...skArgTable('Props') },
    type: { control: 'select', options: ['selection', 'profile-logged-in', 'profile-logged-out'], ...skArgTable('Props') },
    isMobile: { control: 'boolean', name: 'is-mobile', ...skArgTable('Props') },
    width: { control: 'number', ...skArgTable('Props') },
  },
  render: (args) => storyStage(buildDrawerMarkup(args)),
};

export default meta;

type Story = StoryObj<DrawerStoryArgs>;

export const Default: Story = {};