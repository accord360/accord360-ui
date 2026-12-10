import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuPortal} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuPortal>={title:'shadcn/DropdownMenuPortal',component:DropdownMenuPortal};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
