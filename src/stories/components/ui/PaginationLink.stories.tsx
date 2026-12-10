import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationLink} from '../../../components/ui/pagination.js';
import {PaginationExample} from '../registry.examples.js';
const meta:Meta<typeof PaginationLink>={title:'shadcn/PaginationLink',component:PaginationLink};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PaginationExample />)};
