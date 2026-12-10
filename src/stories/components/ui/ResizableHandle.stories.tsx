import type {Meta,StoryObj} from '@storybook/react-vite';
import {ResizableHandle} from '../../../components/ui/resizable.js';
import {ResizeExample} from '../registry.examples.js';
const meta:Meta<typeof ResizableHandle>={title:'shadcn/ResizableHandle',component:ResizableHandle};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ResizeExample />)};
