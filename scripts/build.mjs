import { rmSync, copyFileSync, cpSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
rmSync('dist', { recursive: true, force: true });
execFileSync('tsc', ['-p', 'tsconfig.json'], { stdio: 'inherit' });
copyFileSync('src/theme.css', 'dist/theme.css');
copyFileSync('src/typography.css', 'dist/typography.css');
copyFileSync('src/landing.css', 'dist/landing.css');
cpSync('src/fonts', 'dist/fonts', { recursive: true });

// Native, CSP-restricted hosts use the same values without inline styles.
const { productPalettes } = await import('../dist/theme.js');
const { appendFileSync } = await import('node:fs');
for (const { id, light, dark } of productPalettes) {
  const variables = Object.entries({
    accent: 'primary', 'accent-hover': 'primaryHover', 'accent-soft': 'primarySoft',
    'accent-text': 'primaryForeground', secondary: 'secondary',
  }).map(([token, key]) => `  --a360-${token}: light-dark(${light[key]}, ${dark[key]});`);
  appendFileSync('dist/theme.css', `\nhtml[data-theme][data-palette="${id}"] {\n${variables.join('\n')}\n}\n`);
}
