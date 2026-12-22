import type { Meta, StoryObj } from '@storybook/web-components';

import { defaultDocsParameters, joinAttributes, skArgTable, storyGrid, storyPage, storyPanel, storySection } from '../storybook-helpers';

type IconStoryArgs = {
  name: string;
  size: number;
  dir: string;
  decorative: boolean;
  accessibleLabel: string;
};

const iconNames = ['arrow', 'arrow-left', 'arrow-up-right', 'chart', 'plus', 'close', 'menu', 'search', 'chevron', 'check', 'external', 'moon', 'sun', 'mail', 'github', 'instagram'];

const buildIconMarkup = (args: IconStoryArgs) => {
  const attributes = joinAttributes([
    ['name', args.name],
    ['size', args.size],
    ['dir', args.name === 'chevron' ? args.dir : undefined],
    ['aria-hidden', args.decorative ? true : undefined],
    ['aria-label', args.decorative ? undefined : args.accessibleLabel || args.name],
  ]);

  return `<sk-icon ${attributes}></sk-icon>`;
};

const defaultArgs: IconStoryArgs = {
  name: 'arrow',
  size: 24,
  dir: 'down',
  decorative: false,
  accessibleLabel: 'Arrow',
};

const meta: Meta<IconStoryArgs> = {
  title: 'Components/Icon',
  component: 'sk-icon',
  tags: ['autodocs'],
  parameters: defaultDocsParameters(
    '`<sk-icon>` renders SVG icons. Use `aria-label` when the icon conveys meaning; use `aria-hidden` when decorative.',
  ),
  args: defaultArgs,
  argTypes: {
    name: { control: 'select', options: iconNames, ...skArgTable('Props') },
    size: { control: 'number', ...skArgTable('Props') },
    dir: { control: 'select', options: ['down', 'up', 'left', 'right'], ...skArgTable('Props') },
    decorative: { control: 'boolean', description: 'Sets aria-hidden on the icon.', ...skArgTable('Story Controls') },
    accessibleLabel: { control: 'text', name: 'aria-label', ...skArgTable('Props') },
  },
  render: (args) => buildIconMarkup(args),
};

export default meta;

type Story = StoryObj<IconStoryArgs>;

export const Default: Story = {
  parameters: { docs: { source: { code: buildIconMarkup(defaultArgs) } } },
};

export const Library: Story = {
  render: () =>
    storyPage(
      storySection(
        'Catalogue',
        storyGrid(
          4,
          ...iconNames.map((name) =>
            storyPanel(
              `<div style="display:grid; gap:8px; justify-items:center; text-align:center;">
                <sk-icon name="${name}" size="24" aria-label="${name}"></sk-icon>
                <sk-caption>${name}</sk-caption>
              </div>`,
            ),
          ),
        ),
      ),
    ),
  parameters: { docs: { disable: true } },
};