import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationPrevious} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof PaginationPrevious>={title:'shadcn/PaginationPrevious',component:PaginationPrevious};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
