import type {Meta,StoryObj} from "@storybook/react-vite";
import {DetailActionDialog, LabeledTextField, Button} from "../../index.js";


const meta:Meta<typeof DetailActionDialog>={title:"Accord360/DetailActionDialog",component:DetailActionDialog};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DetailActionDialog action="Edit details" title="Edit workspace" description="Changes apply to this workspace.">{close=><><LabeledTextField label="Name" defaultValue="Design workspace" /><Button onClick={close}>Save changes</Button></>}</DetailActionDialog>)};
