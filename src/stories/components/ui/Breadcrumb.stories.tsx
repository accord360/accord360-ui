import type {Meta,StoryObj} from '@storybook/react-vite';
import {Breadcrumb} from '../../../components/ui/breadcrumb.js';
import {BreadcrumbExample} from '../registry.examples.js';
const meta:Meta<typeof Breadcrumb>={title:'shadcn/Breadcrumb',component:Breadcrumb};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<BreadcrumbExample />)};
