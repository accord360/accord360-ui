import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogAction} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogAction>={title:'shadcn/AlertDialogAction',component:AlertDialogAction};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
