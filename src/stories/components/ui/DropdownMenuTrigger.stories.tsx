import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuTrigger} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuTrigger>={title:'shadcn/DropdownMenuTrigger',component:DropdownMenuTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
