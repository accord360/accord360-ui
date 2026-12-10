import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuShortcut} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuShortcut>={title:'shadcn/DropdownMenuShortcut',component:DropdownMenuShortcut};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
