import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectContent} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectContent>={title:'shadcn/SelectContent',component:SelectContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
