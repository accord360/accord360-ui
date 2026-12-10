import type {Meta,StoryObj} from '@storybook/react-vite';
import {TooltipContent} from '../../../components/ui/tooltip.js';
import {TooltipExample} from '../registry.examples.js';
const meta:Meta<typeof TooltipContent>={title:'shadcn/TooltipContent',component:TooltipContent};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TooltipExample />)};
