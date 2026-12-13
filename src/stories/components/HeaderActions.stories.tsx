import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AppearancePicker, Button, HeaderActions, LanguageSwitcher, useTheme } from "../../index.js";

const meta: Meta<typeof HeaderActions> = { title: "Accord360/HeaderActions", component: HeaderActions };
export default meta;

function Example() {
  const [language, setLanguage] = useState("en");
  const { theme, setTheme } = useTheme();
  return (
    <header style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
      <strong>Accord360</strong>
      <HeaderActions
        language={<LanguageSwitcher label="Language" value={language} onValueChange={setLanguage}
          options={[{ value: "en", label: "English" }, { value: "hi", label: "हिन्दी" }]} />}
        appearance={<AppearancePicker label="Appearance" />}
        system={<Button variant="ghost" aria-pressed={theme === "system"} onClick={() => setTheme("system")}>System</Button>}
        action={<a href="#contact">Contact</a>}
      />
    </header>
  );
}
export const Default: StoryObj = { render: () => <Example /> };
