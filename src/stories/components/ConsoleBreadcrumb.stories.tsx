import type {Meta,StoryObj} from "@storybook/react-vite";
import {ConsoleBreadcrumb} from "../../index.js";


const meta:Meta<typeof ConsoleBreadcrumb>={title:"Accord360/ConsoleBreadcrumb",component:ConsoleBreadcrumb};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ConsoleBreadcrumb items={[{label:"Workspaces",href:"#workspaces"},{label:"Design workspace",href:"#workspace"},{label:"Settings"}]} />)};
export const LongLabels:Story={render:()=>(<ConsoleBreadcrumb items={[{label:"A very long workspace name that should remain readable",href:"#workspace"},{label:"Account settings and security preferences"}]} />)};
