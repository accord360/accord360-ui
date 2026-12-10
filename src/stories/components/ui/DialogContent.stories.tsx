import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogContent} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogContent>={title:'shadcn/DialogContent',component:DialogContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
