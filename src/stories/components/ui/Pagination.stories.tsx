import type {Meta,StoryObj} from '@storybook/react-vite';
import {Pagination} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof Pagination>={title:'shadcn/Pagination',component:Pagination};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
