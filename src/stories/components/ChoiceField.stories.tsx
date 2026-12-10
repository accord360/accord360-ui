import type {Meta,StoryObj} from "@storybook/react-vite";
import {ChoiceField} from "../../index.js";
import {ChoiceExample} from "./presentation.examples.js";

const meta:Meta<typeof ChoiceField>={title:"Accord360/ChoiceField",component:ChoiceField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ChoiceExample />)};
export const Invalid:Story={render:()=>(<ChoiceExample error />)};
export const Disabled:Story={render:()=>(<ChoiceExample disabled />)};
