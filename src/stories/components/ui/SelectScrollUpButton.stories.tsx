import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectScrollUpButton} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectScrollUpButton>={title:'shadcn/SelectScrollUpButton',component:SelectScrollUpButton};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
