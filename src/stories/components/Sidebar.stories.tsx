import type {Meta,StoryObj} from "@storybook/react-vite";
import {Sidebar} from "../../index.js";

import {SidebarExample} from "./registry.examples.js";
const meta:Meta<typeof Sidebar>={title:"Accord360/Sidebar",component:Sidebar};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SidebarExample />)};
export const Collapsed:Story={render:()=>(<SidebarExample collapsed />)};

import {I18nProvider,ThemeRoot} from "../../index.js";
import {pseudoMessages} from "./i18n.examples.js";
export const RightToLeft:Story={render:()=> <I18nProvider locale="ar" messages={pseudoMessages}><ThemeRoot><SidebarExample /></ThemeRoot></I18nProvider>};
