import type {Meta,StoryObj} from "@storybook/react-vite";
import {Toaster} from "../../index.js";

import {ToastExample} from "./registry.examples.js";
const meta:Meta<typeof Toaster>={title:"Accord360/Toaster",component:Toaster};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ToastExample />)};
