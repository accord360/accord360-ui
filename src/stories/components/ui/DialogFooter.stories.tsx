import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogFooter} from '../../../components/ui/dialog.js';
import {DialogExample} from '../registry.examples.js';
const meta:Meta<typeof DialogFooter>={title:'shadcn/DialogFooter',component:DialogFooter};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<DialogExample />)};
