import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogDescription} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogDescription>={title:'shadcn/DialogDescription',component:DialogDescription};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
