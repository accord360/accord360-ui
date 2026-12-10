import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuRadioItem} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuRadioItem>={title:'shadcn/DropdownMenuRadioItem',component:DropdownMenuRadioItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
