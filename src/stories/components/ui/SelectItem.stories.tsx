import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectItem} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectItem>={title:'shadcn/SelectItem',component:SelectItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
