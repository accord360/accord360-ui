import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuGroup} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuGroup>={title:'shadcn/DropdownMenuGroup',component:DropdownMenuGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
