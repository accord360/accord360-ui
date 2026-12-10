import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectSeparator} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectSeparator>={title:'shadcn/SelectSeparator',component:SelectSeparator};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
