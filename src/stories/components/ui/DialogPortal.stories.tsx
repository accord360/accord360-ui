import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogPortal} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogPortal>={title:'shadcn/DialogPortal',component:DialogPortal};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
