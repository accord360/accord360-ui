import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectTrigger} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectTrigger>={title:'shadcn/SelectTrigger',component:SelectTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
