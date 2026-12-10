import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationNext} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof PaginationNext>={title:'shadcn/PaginationNext',component:PaginationNext};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
