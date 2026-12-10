import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogOverlay} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogOverlay>={title:'shadcn/DialogOverlay',component:DialogOverlay};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
