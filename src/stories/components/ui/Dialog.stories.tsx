import type {Meta,StoryObj} from '@storybook/react-vite';
import {Dialog} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof Dialog>={title:'shadcn/Dialog',component:Dialog};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
