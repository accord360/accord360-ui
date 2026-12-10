import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetContent} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetContent>={title:'shadcn/SheetContent',component:SheetContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
