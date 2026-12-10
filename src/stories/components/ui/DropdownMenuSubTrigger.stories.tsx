import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuSubTrigger} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuSubTrigger>={title:'shadcn/DropdownMenuSubTrigger',component:DropdownMenuSubTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
