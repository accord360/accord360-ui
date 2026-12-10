import type {Meta,StoryObj} from '@storybook/react-vite';
import {SidebarMenuItem} from '../../../components/ui/sidebar.js';
import {SidebarExample} from '../registry.examples.js';
const meta:Meta<typeof SidebarMenuItem>={title:'shadcn/SidebarMenuItem',component:SidebarMenuItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SidebarExample raw />)};
export const Collapsed:Story={render:()=><SidebarExample raw collapsed />};
