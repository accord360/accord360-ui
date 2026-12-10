import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetFooter} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof SheetFooter>={title:'shadcn/SheetFooter',component:SheetFooter};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
