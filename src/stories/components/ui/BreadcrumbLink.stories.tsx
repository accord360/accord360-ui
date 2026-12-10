import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbLink} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbLink>={title:'shadcn/BreadcrumbLink',component:BreadcrumbLink};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
