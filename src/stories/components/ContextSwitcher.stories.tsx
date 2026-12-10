import type {Meta,StoryObj} from "@storybook/react-vite";
import {ContextSwitcher} from "../../index.js";
import {ContextExample} from "./presentation.examples.js";

const meta:Meta<typeof ContextSwitcher>={title:"Accord360/ContextSwitcher",component:ContextSwitcher};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ContextExample />)};
export const Empty:Story={render:()=>(<ContextExample empty />)};
