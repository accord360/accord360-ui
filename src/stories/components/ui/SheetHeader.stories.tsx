import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetHeader} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetHeader>={title:'shadcn/SheetHeader',component:SheetHeader};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
