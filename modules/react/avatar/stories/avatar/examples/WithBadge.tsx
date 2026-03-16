import {Avatar} from '@workday/canvas-kit-react/avatar';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const containerStyles = createStyles({
  display: 'flex',
  gap: system.space.x4,
  alignItems: 'center',
});

const labelStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: system.space.x2,
});

const textStyles = createStyles({
  fontSize: system.fontSize.subtext.medium,
  color: system.color.text.default,
});

export const WithBadge = () => (
  <div className={containerStyles}>
    <div className={labelStyles}>
      <Avatar as="div" altText="Avatar with alert badge" size="large">
        <Avatar.Badge variant="alert" />
      </Avatar>
      <span className={textStyles}>Alert</span>
    </div>
    <div className={labelStyles}>
      <Avatar as="div" altText="Avatar with warning badge" size="large">
        <Avatar.Badge variant="warning" />
      </Avatar>
      <span className={textStyles}>Warning</span>
    </div>
    <div className={labelStyles}>
      <Avatar as="div" altText="Avatar with good badge" size="large">
        <Avatar.Badge variant="good" />
      </Avatar>
      <span className={textStyles}>Good</span>
    </div>
    <div className={labelStyles}>
      <Avatar
        as="div"
        altText="Avatar with image and badge"
        url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
        size="large"
      >
        <Avatar.Badge variant="good" />
      </Avatar>
      <span className={textStyles}>With Image</span>
    </div>
  </div>
);
