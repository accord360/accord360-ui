import type {Meta,StoryObj} from '@storybook/react-vite';
import {ScrollArea} from '../../../components/ui/scroll-area.js';
import {ScrollExample} from '../registry.examples.js';
const meta:Meta<typeof ScrollArea>={title:'shadcn/ScrollArea',component:ScrollArea};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ScrollExample />)};
