import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuSeparator} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuSeparator>={title:'shadcn/DropdownMenuSeparator',component:DropdownMenuSeparator};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
