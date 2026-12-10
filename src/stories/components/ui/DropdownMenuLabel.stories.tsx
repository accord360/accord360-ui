import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuLabel} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuLabel>={title:'shadcn/DropdownMenuLabel',component:DropdownMenuLabel};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
