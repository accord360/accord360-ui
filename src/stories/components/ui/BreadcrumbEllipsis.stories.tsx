import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbEllipsis} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbEllipsis>={title:'shadcn/BreadcrumbEllipsis',component:BreadcrumbEllipsis};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
