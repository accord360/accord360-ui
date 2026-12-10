import type {Meta,StoryObj} from "@storybook/react-vite";
import {SectionPanel, Button} from "../../index.js";


const meta:Meta<typeof SectionPanel>={title:"Accord360/SectionPanel",component:SectionPanel};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SectionPanel title="Workspace details" description="Reusable presentation without feature data." action={<Button variant="secondary">Edit</Button>}><p>Design workspace</p></SectionPanel>)};
