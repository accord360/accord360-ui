import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ThemeSwitcher,
  ModeSwitcher,
  ThemeRoot,
  defaultPalettes,
} from "../../index.js";
const meta: Meta<typeof ThemeSwitcher> = {
  title: "Accord360/ThemeSwitcher",
  component: ThemeSwitcher,
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          minHeight: "24rem",
          paddingBlock: "3rem",
        }}
      >
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <ThemeRoot paletteStorageKey="storybook-palette">
      <ThemeSwitcher />
    </ThemeRoot>
  ),
};
export const IndependentFromMode: Story = {
  render: () => (
    <ThemeRoot defaultTheme="dark">
      <ModeSwitcher />
      <ThemeSwitcher />
    </ThemeRoot>
  ),
};
export const Configurable: Story = {
  render: () => (
    <ThemeRoot
      palettes={[
        ...defaultPalettes,
        { ...defaultPalettes[1], id: "company", label: "Company palette" },
      ]}
    >
      <ThemeSwitcher />
    </ThemeRoot>
  ),
};
