import type {Meta,StoryObj} from '@storybook/react-vite';
import {Tooltip} from '../../../components/ui/tooltip.js';
import {TooltipExample} from '../registry.examples.js';
const meta:Meta<typeof Tooltip>={title:'shadcn/Tooltip',component:Tooltip};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TooltipExample />)};
