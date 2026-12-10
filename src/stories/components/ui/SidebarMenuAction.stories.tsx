import type {Meta,StoryObj} from '@storybook/react-vite';
import {SidebarMenuAction} from '../../../components/ui/sidebar.js';
import {SidebarExample} from '../registry.examples.js';
const meta:Meta<typeof SidebarMenuAction>={title:'shadcn/SidebarMenuAction',component:SidebarMenuAction};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SidebarExample raw />)};
export const Collapsed:Story={render:()=><SidebarExample raw collapsed />};
