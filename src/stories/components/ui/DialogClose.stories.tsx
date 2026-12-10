import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogClose} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogClose>={title:'shadcn/DialogClose',component:DialogClose};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
