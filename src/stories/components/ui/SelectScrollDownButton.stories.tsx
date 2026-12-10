import type {Meta,StoryObj} from '@storybook/react-vite';
import {SelectScrollDownButton} from '../../../components/ui/select.js';
import {SelectExample} from '../registry.examples.js';
const meta:Meta<typeof SelectScrollDownButton>={title:'shadcn/SelectScrollDownButton',component:SelectScrollDownButton};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SelectExample />)};
