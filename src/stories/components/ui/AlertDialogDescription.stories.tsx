import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogDescription} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogDescription>={title:'shadcn/AlertDialogDescription',component:AlertDialogDescription};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
