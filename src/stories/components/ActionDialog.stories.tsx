import type {Meta,StoryObj} from "@storybook/react-vite";
import {ActionDialog} from "../../index.js";
import {ActionExample} from "./presentation.examples.js";

const meta:Meta<typeof ActionDialog>={title:"Accord360/ActionDialog",component:ActionDialog};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ActionExample />)};

export const Destructive:Story={render:()=> <ActionExample destructive />};
