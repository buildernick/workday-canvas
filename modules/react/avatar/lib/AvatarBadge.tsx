import React from 'react';
import {createComponent} from '@workday/canvas-kit-react/common';
import {createStencil, px2rem} from '@workday/canvas-kit-styling';
import {mergeStyles} from '@workday/canvas-kit-react/layout';
import {system} from '@workday/canvas-tokens-web';

export interface AvatarBadgeProps {
  /**
   * The variant of the badge, representing different status states.
   * - `alert` (red): Critical or error state
   * - `warning` (yellow): Caution or warning state
   * - `good` (green): Positive or success state
   * @default "alert"
   */
  variant?: 'alert' | 'warning' | 'good';
}

const avatarBadgeStencil = createStencil({
  base: {
    position: 'absolute',
    top: px2rem(-2),
    right: px2rem(-2),
    width: px2rem(12),
    height: px2rem(12),
    borderRadius: system.shape.round,
    border: `${px2rem(2)} solid ${system.color.bg.default}`,
    pointerEvents: 'none',
  },
  modifiers: {
    variant: {
      alert: {
        backgroundColor: system.color.bg.critical.default,
      },
      warning: {
        backgroundColor: system.color.bg.caution.default,
      },
      good: {
        backgroundColor: system.color.bg.positive.default,
      },
    },
  },
  defaultModifiers: {
    variant: 'alert',
  },
});

/**
 * `Avatar.Badge` is a small circular indicator positioned at the top-right of the Avatar.
 * It can be used to show status (alert, warning, or good/success).
 *
 * ```tsx
 * <Avatar size="medium">
 *   <Avatar.Badge variant="alert" />
 * </Avatar>
 * ```
 */
export const AvatarBadge = createComponent('span')({
  displayName: 'Avatar.Badge',
  Component({variant = 'alert', ...elemProps}: AvatarBadgeProps, ref, Element) {
    return (
      <Element
        ref={ref}
        aria-hidden="true"
        {...mergeStyles(elemProps, avatarBadgeStencil({variant}))}
      />
    );
  },
});
