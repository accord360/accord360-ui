import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogTrigger} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogTrigger>={title:'shadcn/DialogTrigger',component:DialogTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
