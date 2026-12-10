import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuSub} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuSub>={title:'shadcn/DropdownMenuSub',component:DropdownMenuSub};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
