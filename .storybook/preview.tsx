import type { Preview } from '@storybook/react-vite';
import { ThemeRoot } from '../src/index.js';
import '../src/theme.css';
const preview: Preview = {
  globalTypes: {
    palette: { description: 'Palette', toolbar: { icon: 'circle', items: ['emerald', 'indigo', 'amber', 'slate'], dynamicTitle: true } },
    theme: { description: 'Theme', toolbar: { icon: 'paintbrush', items: ['light', 'dark', 'system'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light', palette: 'emerald' },
  decorators: [(Story, context) => <ThemeRoot theme={context.globals.theme} palette={context.globals.palette} style={{ minHeight: '100vh', padding: context.parameters.layout === 'fullscreen' ? 0 : '1.5rem' }}><Story /></ThemeRoot>],
  parameters: { options: { storySort: { order: ['Review', 'Accord360', 'shadcn'] } }, layout: 'padded', a11y: { test: 'error' } },
};
export default preview;
