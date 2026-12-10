import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogTrigger} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogTrigger>={title:'shadcn/AlertDialogTrigger',component:AlertDialogTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
