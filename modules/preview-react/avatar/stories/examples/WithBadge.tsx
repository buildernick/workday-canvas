import {Avatar} from '@workday/canvas-kit-preview-react/avatar';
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
      <Avatar name="John Doe" size="large">
        <Avatar.Badge variant="alert" />
      </Avatar>
      <span className={textStyles}>Alert</span>
    </div>
    <div className={labelStyles}>
      <Avatar name="Jane Smith" size="large" variant="amber">
        <Avatar.Badge variant="warning" />
      </Avatar>
      <span className={textStyles}>Warning</span>
    </div>
    <div className={labelStyles}>
      <Avatar name="Bob Johnson" size="large" variant="teal">
        <Avatar.Badge variant="good" />
      </Avatar>
      <span className={textStyles}>Good</span>
    </div>
    <div className={labelStyles}>
      <Avatar
        name="Sarah Wilson"
        url="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
        size="large"
        variant="purple"
      >
        <Avatar.Badge variant="good" />
      </Avatar>
      <span className={textStyles}>With Image</span>
    </div>
  </div>
);
