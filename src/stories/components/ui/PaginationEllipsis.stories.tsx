import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationEllipsis} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof PaginationEllipsis>={title:'shadcn/PaginationEllipsis',component:PaginationEllipsis};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
