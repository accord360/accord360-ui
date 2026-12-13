import type {Meta,StoryObj} from "@storybook/react-vite";
import {SidebarAccount, Button, AppearancePicker} from "../../index.js";


const meta:Meta<typeof SidebarAccount>={title:"Accord360/SidebarAccount",component:SidebarAccount};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<div style={{width:300}}><SidebarAccount name="Jordan Davis" accountHref="#account" signOutHref="#signout"><AppearancePicker /></SidebarAccount></div>)};
export const CustomSignOut:Story={render:()=>(<div style={{width:300}}><SidebarAccount name="Avery Kim" accountHref="#account" signOutHref="#signout" signOutControl={<Button variant="secondary">Sign out</Button>} subtitle="Workspace overview" /></div>)};
export const LongName:Story={render:()=>(<div style={{width:260}}><SidebarAccount name="An exceptionally long account display name" accountHref="#account" signOutHref="#signout" /></div>)};
