import type {Meta,StoryObj} from '@storybook/react-vite';
import {TooltipTrigger} from '../../../components/ui/tooltip.js';
import {TooltipExample} from '../registry.examples.js';
const meta:Meta<typeof TooltipTrigger>={title:'shadcn/TooltipTrigger',component:TooltipTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TooltipExample />)};
