import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectGroup} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectGroup>={title:'shadcn/SelectGroup',component:SelectGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
