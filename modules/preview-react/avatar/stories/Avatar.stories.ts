import {Meta, StoryObj} from '@storybook/react';

import mdxDoc from './Avatar.mdx';

import {Avatar} from '@workday/canvas-kit-preview-react/avatar';

import {Basic as BasicExample} from './examples/Basic';
import {Image as ImageExample} from './examples/Image';
import {Size as SizeExample} from './examples/Size';
import {Variant as VariantExample} from './examples/Variant';
import {Custom as CustomExample} from './examples/Custom';
import {Decorative as DecorativeExample} from './examples/Decorative';
import {WithBadge as WithBadgeExample} from './examples/WithBadge';

export default {
  title: 'Preview/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: mdxDoc,
    },
  },
} as Meta<typeof Avatar>;

type Story = StoryObj<typeof Avatar>;

export const Basic: Story = {
  render: BasicExample,
};

export const Image: Story = {
  render: ImageExample,
};

export const Size: Story = {
  render: SizeExample,
};

export const Variant: Story = {
  render: VariantExample,
};

export const Custom: Story = {
  render: CustomExample,
};

export const Decorative: Story = {
  render: DecorativeExample,
};

export const WithBadge: Story = {
  render: WithBadgeExample,
};
