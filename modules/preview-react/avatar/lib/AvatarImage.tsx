import {createComponent} from '@workday/canvas-kit-react/common';

import {handleCsProp, createStencil, CSProps} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

export interface AvatarImageProps extends CSProps {}

export const avatarImageStencil = createStencil({
  base: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    borderRadius: system.shape.round,
  },
});

export const AvatarImage = createComponent('img')({
  displayName: 'AvatarImage',
  Component: ({...elemProps}: AvatarImageProps, ref, Element) => {
    return <Element ref={ref} {...handleCsProp(elemProps, avatarImageStencil())} />;
  },
});
