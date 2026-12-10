import type {Meta,StoryObj} from '@storybook/react-vite';
import {SidebarInset} from '../../../components/ui/sidebar.js';
import {SidebarExample} from '../registry.examples.js';
const meta:Meta<typeof SidebarInset>={title:'shadcn/SidebarInset',component:SidebarInset};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SidebarExample raw />)};
export const Collapsed:Story={render:()=><SidebarExample raw collapsed />};
