import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogTitle} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogTitle>={title:'shadcn/DialogTitle',component:DialogTitle};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
