import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { LanguageSwitcher, ThemeRoot } from "../../index.js";

const options = [
  { value: "en", label: "English", lang: "en" },
  { value: "hi", label: "हिन्दी", lang: "hi" },
  { value: "ar", label: "العربية", lang: "ar", dir: "rtl" as const },
];
const meta: Meta<typeof LanguageSwitcher> = {
  title: "Accord360/LanguageSwitcher",
  component: LanguageSwitcher,
  args: { label: "Language", value: "en", options },
  decorators: [(Story) => <ThemeRoot><Story /></ThemeRoot>],
};
export default meta;
type Story = StoryObj<typeof LanguageSwitcher>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <LanguageSwitcher {...args} value={value} onValueChange={setValue} />;
  },
};
export const NarrowAndLocalized: Story = {
  args: { label: "भाषा चुनें", value: "hi" },
  render: (args) => <div style={{ width: 140 }}><LanguageSwitcher {...args} /></div>,
};
export const RightToLeft: Story = {
  args: { label: "اللغة", value: "ar", dir: "rtl" },
};
export const Disabled: Story = { args: { disabled: true } };
export const DarkHindi: Story = {
  args: { label: "भाषा", value: "hi" },
  render: (args) => <ThemeRoot theme="dark"><LanguageSwitcher {...args} /></ThemeRoot>,
};
export const HostedForm: Story = {
  render: (args) => (
    <form onSubmit={(event) => event.preventDefault()}>
      <LanguageSwitcher {...args} name="locale" fallbackLabel="Change language" />
    </form>
  ),
};
