import type {Meta,StoryObj} from '@storybook/react-vite';
import {ScrollBar} from '../../../components/ui/scroll-area.js';
import {ScrollExample} from '../registry.examples.js';
const meta:Meta<typeof ScrollBar>={title:'shadcn/ScrollBar',component:ScrollBar};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ScrollExample />)};
