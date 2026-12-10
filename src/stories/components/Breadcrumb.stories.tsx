import type {Meta,StoryObj} from '@storybook/react-vite';
import {Breadcrumb} from '../../index.js';
import {BreadcrumbExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/Breadcrumb',component:Breadcrumb} satisfies Meta<typeof Breadcrumb>;
type Story=StoryObj;
export const Default:Story={render:()=> <BreadcrumbExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
