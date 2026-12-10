import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetTitle} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetTitle>={title:'shadcn/SheetTitle',component:SheetTitle};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
