import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogOverlay} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogOverlay>={title:'shadcn/AlertDialogOverlay',component:AlertDialogOverlay};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
