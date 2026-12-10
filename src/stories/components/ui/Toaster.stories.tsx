import type {Meta,StoryObj} from '@storybook/react-vite';
import {Toaster} from '../../../components/ui/sonner.js';
import {ToastExample} from '../registry.examples.js';
const meta:Meta<typeof Toaster>={title:'shadcn/Toaster',component:Toaster};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ToastExample />)};
