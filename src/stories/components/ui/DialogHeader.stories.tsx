import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogHeader} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogHeader>={title:'shadcn/DialogHeader',component:DialogHeader};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
