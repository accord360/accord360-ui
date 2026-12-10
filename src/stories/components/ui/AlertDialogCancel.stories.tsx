import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogCancel} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogCancel>={title:'shadcn/AlertDialogCancel',component:AlertDialogCancel};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
