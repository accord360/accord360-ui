import type {Meta,StoryObj} from "@storybook/react-vite";
import {SecretInput} from "../../index.js";
import {SecretExample} from "./presentation.examples.js";

const meta:Meta<typeof SecretInput>={title:"Accord360/SecretInput",component:SecretInput};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SecretExample />)};
export const Disabled:Story={render:()=>(<SecretExample disabled />)};

export const WithoutEnhancement:Story={render:()=> <SecretExample enhance={false} />};
