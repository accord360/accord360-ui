import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetClose} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetClose>={title:'shadcn/SheetClose',component:SheetClose};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
