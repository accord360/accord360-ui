import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbItem} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbItem>={title:'shadcn/BreadcrumbItem',component:BreadcrumbItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
