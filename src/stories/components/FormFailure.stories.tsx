import type {Meta,StoryObj} from "@storybook/react-vite";
import {FormFailure} from "../../index.js";
import {FailureExample} from "./presentation.examples.js";

const meta:Meta<typeof FormFailure>={title:"Accord360/FormFailure",component:FormFailure};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FailureExample />)};
export const Failure:Story={render:()=>(<FormFailure message="Unable to save. Your entries are preserved." conflict={false} onReload={()=>{}} />)};
export const NoMessage:Story={render:()=>(<FormFailure message={null} conflict={false} onReload={()=>{}} />)};
