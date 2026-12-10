import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuContent} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuContent>={title:'shadcn/DropdownMenuContent',component:DropdownMenuContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
