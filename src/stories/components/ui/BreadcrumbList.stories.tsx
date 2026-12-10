import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbList} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbList>={title:'shadcn/BreadcrumbList',component:BreadcrumbList};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
