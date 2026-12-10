import type {Meta,StoryObj} from '@storybook/react-vite';
import {Select} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof Select>={title:'shadcn/Select',component:Select};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
