import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuItem} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuItem>={title:'shadcn/DropdownMenuItem',component:DropdownMenuItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
