import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbPage} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof BreadcrumbPage>={title:'shadcn/BreadcrumbPage',component:BreadcrumbPage};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
