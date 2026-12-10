import type {Meta,StoryObj} from "@storybook/react-vite";
import {LabeledTextField} from "../../index.js";


const meta:Meta<typeof LabeledTextField>={title:"Accord360/LabeledTextField",component:LabeledTextField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<LabeledTextField label="Workspace name" description="A name your team will recognize." placeholder="Design workspace" />)};
export const Invalid:Story={render:()=>(<LabeledTextField label="Workspace name" defaultValue="!" errors={[{message:"Use a recognizable name."}]} />)};
export const Disabled:Story={render:()=>(<LabeledTextField label="Workspace name" defaultValue="Design workspace" disabled />)};
