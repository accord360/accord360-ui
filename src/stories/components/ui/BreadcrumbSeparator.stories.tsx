import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbSeparator} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbSeparator>={title:'shadcn/BreadcrumbSeparator',component:BreadcrumbSeparator};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
