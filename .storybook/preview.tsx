import type { Preview } from '@storybook/react-vite';
import { ThemeRoot } from '../src/index.js';
import '../src/theme.css';
const preview: Preview = {
  globalTypes: {
    theme: { description: 'Theme', toolbar: { icon: 'paintbrush', items: ['light', 'dark', 'system'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light' },
  decorators: [(Story, context) => <ThemeRoot theme={context.globals.theme} style={{ minHeight: '100vh', padding: context.parameters.layout === 'fullscreen' ? 0 : '1.5rem' }}><Story /></ThemeRoot>],
  parameters: { layout: 'padded', a11y: { test: 'error' } },
};
export default preview;
