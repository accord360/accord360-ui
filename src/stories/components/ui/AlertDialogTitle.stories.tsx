import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogTitle} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogTitle>={title:'shadcn/AlertDialogTitle',component:AlertDialogTitle};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
