import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuCheckboxItem} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuCheckboxItem>={title:'shadcn/DropdownMenuCheckboxItem',component:DropdownMenuCheckboxItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
