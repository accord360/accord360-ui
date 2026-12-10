import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetDescription} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetDescription>={title:'shadcn/SheetDescription',component:SheetDescription};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
