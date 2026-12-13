import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppearancePicker, ThemeRoot } from "../../index.js";

const preview = { display: "flex", justifyContent: "flex-end", paddingInline: "clamp(16px, 12vw, 160px)", boxSizing: "border-box" as const, alignItems: "flex-start", paddingBlock: 40, minHeight: "100vh" };

const meta = {
  title: "Accord360/AppearancePicker",
  component: AppearancePicker,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppearancePicker>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <ThemeRoot style={preview} storageKey="storybook-mode" paletteStorageKey="storybook-palette">
      <AppearancePicker />
    </ThemeRoot>
  ),
};

export const Dark: StoryObj = {
  render: () => (
    <ThemeRoot style={preview} defaultTheme="dark">
      <AppearancePicker />
    </ThemeRoot>
  ),
};
