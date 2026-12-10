import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectLabel} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectLabel>={title:'shadcn/SelectLabel',component:SelectLabel};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
