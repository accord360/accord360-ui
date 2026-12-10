import type {Meta,StoryObj} from '@storybook/react-vite';
import {ResizablePanelGroup} from '../../../components/ui/resizable.js';
import {ResizeExample} from '../registry.examples.js';
const meta:Meta<typeof ResizablePanelGroup>={title:'shadcn/ResizablePanelGroup',component:ResizablePanelGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ResizeExample />)};
