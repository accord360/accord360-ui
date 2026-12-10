import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuSubContent} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuSubContent>={title:'shadcn/DropdownMenuSubContent',component:DropdownMenuSubContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
