# Canvas Kit Repository Guide for AI Agents

This guide helps AI agents efficiently navigate and modify the Canvas Kit design system repository.

## Repository Overview

Canvas Kit is a Workday design system built with React, TypeScript, and Storybook. It's a monorepo using Lerna with workspaces.

**Key Technologies:**
- React 18
- TypeScript 5.0
- Storybook 7.6
- Custom styling transform system (@workday/canvas-kit-styling-transform)
- Emotion for CSS-in-JS

## Project Structure

```
canvas-kit/
├── modules/                    # All component packages
│   ├── react/                 # Main React components (stable)
│   ├── preview-react/         # Preview components (beta)
│   ├── labs-react/            # Labs components (experimental)
│   ├── docs/                  # Documentation utilities
│   └── styling-transform/     # Custom TypeScript transformer
├── .storybook/                # Storybook configuration
├── public/                    # Static assets (fonts, etc.)
└── utils/                     # Build utilities
```

## Component Structure

```
modules/react/{component-name}/
├── lib/{ComponentName}/           # Component implementation
│   ├── {ComponentName}.tsx        # Main component
│   ├── use{ComponentName}Model.ts # State/model hook (if compound)
│   └── {SubComponent}.tsx         # Sub-components
├── stories/
│   ├── examples/                  # Story examples (Basic.tsx, etc.)
│   ├── {component}.stories.ts     # Storybook config
│   └── {component}.mdx            # Documentation
├── spec/                          # Unit tests
└── index.ts                       # Public exports
```

## Component Architecture Patterns

### 1. Compound Components (Recommended Pattern)

Most components use the compound component pattern with:
- A container component that manages state via a model
- Subcomponents exposed via `.SubComponent` static properties
- Context for sharing state between subcomponents

**Example:** `Pagination`, `Menu`, `Select`

```tsx
<Pagination>
  <Pagination.Controls>
    <Pagination.StepToPreviousButton />
    <Pagination.PageList>{...}</Pagination.PageList>
    <Pagination.StepToNextButton />
  </Pagination.Controls>
</Pagination>
```

### 2. Component Creation

Components are created using `createComponent()` from `@workday/canvas-kit-react/common`:

```tsx
export const MyComponent = createComponent('div')({
  displayName: 'MyComponent',
  Component(props, ref, Element) {
    return <Element ref={ref} {...mergeStyles(props, myStencil())} />;
  },
  subComponents: {
    SubComponent: MySubComponent,
  },
});
```

### 3. Model Pattern

Complex components use models for state management:

```tsx
const model = useMyComponentModel(config);

// Model structure:
interface Model {
  state: {...},
  events: {...}
}
```

## Styling System

**CRITICAL:** Canvas Kit uses a custom TypeScript transformer (`@workday/canvas-kit-styling-transform`) that performs static analysis on styles.

### Creating Styles with `createStencil`

```tsx
import {createStencil, px2rem} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const myStencil = createStencil({
  base: {
    padding: system.space.x2,                          // ✅ Direct token
    border: `${px2rem(1)} solid ${system.color.border.input.default}`, // ✅ Use px2rem + .default
    borderRadius: system.shape.round,                  // ✅ Direct shape token
    
    // ❌ WRONG: border: `${system.space.x0p5} solid ...`  (x0p5 doesn't exist)
    // ❌ WRONG: borderColor: system.color.border.input    (needs .default)
  },
  modifiers: {
    size: {
      small: { fontSize: system.fontSize.subtext.small },
      large: { fontSize: system.fontSize.subtext.large },
    }
  }
});
```

### Token Rules

**IMPORTANT:** Most color/border tokens need `.default`, `.strong`, or `.soft`:
- ❌ `system.color.border.input` → ✅ `system.color.border.input.default`
- ❌ `system.color.border.primary` → ✅ `system.color.border.primary.default`

For borders, use `px2rem(1)` not space tokens:
```tsx
border: `${px2rem(1)} solid ${system.color.border.input.default}`
boxShadow: `0 0 0 ${px2rem(2)} ${system.color.bg.primary.soft}`
padding: system.space.x2           // Direct spacing OK
fontSize: system.fontSize.subtext.medium
borderRadius: system.shape.round
```

## Storybook Structure

### Configuration
- **Main config:** `.storybook/main.ts`
- **Preview config:** `.storybook/preview.js`
- **Theme:** `.storybook/theme.js`
- **Sidebar labels:** `.storybook/Label.tsx`

### Adding Stories

1. Create example file: `modules/react/{component}/stories/examples/MyExample.tsx`
2. Import in stories file: `modules/react/{component}/stories/{component}.stories.ts`
3. Export as story:

```tsx
// In MyExample.tsx
export const MyExample = () => { /* ... */ };

// In component.stories.ts
import {MyExample as MyExampleComponent} from './examples/MyExample';

export const MyExample: Story = {
  render: MyExampleComponent,
};
```

### Story Organization

Stories are categorized by:
- `Components/Navigation/Pagination`
- `Components/Inputs/TextInput`
- `Preview/Avatar` (beta components)
- `Labs/SidePanel` (experimental)

## Adding a New Subcomponent

1. Create `modules/react/{component}/lib/{Component}/{SubComponent}.tsx`
2. Add to `subComponents` in main component file
3. Create example in `stories/examples/WithNewFeature.tsx`
4. Import and export in `{component}.stories.ts`

## Common Patterns

```tsx
// Access context
const model = React.useContext(ComponentContext);
model.state.value; model.events.setValue();

// Merge styles
<Element {...mergeStyles(props, myStencil({variant: 'primary'}))} />

// Accessibility (always include)
<button aria-label="Close" role="button">
```

## Development Commands

```bash
yarn start      # Storybook (port 9001)
yarn build      # Build packages
yarn test       # Run tests
```

## Troubleshooting

**Styling Transform Errors** (`Error: Unknown type at: "system.color.X"`):
- Token needs `.default`, `.strong`, or `.soft` property
- Check TextInput/Button for reference patterns
- Errors appear in dev server logs during webpack compilation

**Find Examples:**
```bash
grep -r "createStencil" modules/react/{similar-component}
grep -r "useContext" modules/react/{similar-component}
```

## Quick Checklist

When adding features:
1. Create/modify component files
2. Add to subComponents object
3. Create example story in `stories/examples/`
4. Export in `{component}.stories.ts`
5. Use correct tokens (`.default` for colors/borders)
6. Check dev server logs for errors
7. Test in Storybook at `localhost:9001`
