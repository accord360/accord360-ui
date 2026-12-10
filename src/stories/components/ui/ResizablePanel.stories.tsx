import type {Meta,StoryObj} from '@storybook/react-vite';
import {ResizablePanel} from '../../../components/ui/resizable.js';
import {ResizeExample} from '../registry.examples.js';
const meta:Meta<typeof ResizablePanel>={title:'shadcn/ResizablePanel',component:ResizablePanel};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ResizeExample />)};
