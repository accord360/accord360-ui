import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogPortal} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogPortal>={title:'shadcn/AlertDialogPortal',component:AlertDialogPortal};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
