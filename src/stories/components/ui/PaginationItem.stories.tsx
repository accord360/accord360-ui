import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationItem} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof PaginationItem>={title:'shadcn/PaginationItem',component:PaginationItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
