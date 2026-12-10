import type {Meta,StoryObj} from '@storybook/react-vite';
import {Sheet} from '../../../components/ui/sheet.js';
import {SheetExample} from '../registry.examples.js';
const meta:Meta<typeof Sheet>={title:'shadcn/Sheet',component:Sheet};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<SheetExample />)};
