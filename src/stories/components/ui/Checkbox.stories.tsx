import type {Meta,StoryObj} from '@storybook/react-vite';
import {Checkbox} from '../../../components/ui/checkbox.js';

const meta:Meta<typeof Checkbox>={title:'shadcn/Checkbox',component:Checkbox};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Checkbox aria-label="Enable notifications" />)};
export const Checked:Story={render:()=><Checkbox aria-label="Enable notifications" defaultChecked />};
export const Disabled:Story={render:()=><Checkbox aria-label="Enable notifications" disabled />};
