import type {Meta,StoryObj} from "@storybook/react-vite";
import {SelectionForm} from "../../index.js";
import {SelectionExample} from "./presentation.examples.js";

const meta:Meta<typeof SelectionForm>={title:"Accord360/SelectionForm",component:SelectionForm};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectionExample />)};
export const Failure:Story={render:()=>(<SelectionExample fail />)};
export const Empty:Story={render:()=>(<SelectionExample empty />)};
