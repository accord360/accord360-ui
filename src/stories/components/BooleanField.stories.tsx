import type {Meta,StoryObj} from "@storybook/react-vite";
import {BooleanField} from "../../index.js";
import {BooleanExample} from "./presentation.examples.js";

const meta:Meta<typeof BooleanField>={title:"Accord360/BooleanField",component:BooleanField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BooleanExample />)};
export const Invalid:Story={render:()=>(<BooleanExample error />)};
export const Disabled:Story={render:()=>(<BooleanExample disabled />)};
