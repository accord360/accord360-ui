import type {Meta,StoryObj} from '@storybook/react-vite';
import {DropdownMenuRadioGroup} from '../../../components/ui/dropdown-menu.js';
import {DropdownExample} from '../registry.examples.js';
const meta:Meta<typeof DropdownMenuRadioGroup>={title:'shadcn/DropdownMenuRadioGroup',component:DropdownMenuRadioGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DropdownExample />)};
