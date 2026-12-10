import type {Meta,StoryObj} from '@storybook/react-vite';
import {AlertDialog} from '../../../components/ui/alert-dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof AlertDialog>={title:'shadcn/AlertDialog',component:AlertDialog};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample alert />)};
