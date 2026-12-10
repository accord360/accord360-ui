import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetTrigger} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetTrigger>={title:'shadcn/SheetTrigger',component:SheetTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
