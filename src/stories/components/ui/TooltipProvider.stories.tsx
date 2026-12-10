import type {Meta,StoryObj} from '@storybook/react-vite';
import {TooltipProvider} from '../../../components/ui/tooltip.js';
import {TooltipExample} from '../registry.examples.js';
const meta:Meta<typeof TooltipProvider>={title:'shadcn/TooltipProvider',component:TooltipProvider};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TooltipExample />)};
