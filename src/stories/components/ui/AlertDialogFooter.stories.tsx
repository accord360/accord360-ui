import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialogFooter} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialogFooter>={title:'shadcn/AlertDialogFooter',component:AlertDialogFooter};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
