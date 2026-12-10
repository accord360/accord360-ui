import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogContent} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogContent>={title:'shadcn/AlertDialogContent',component:AlertDialogContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
