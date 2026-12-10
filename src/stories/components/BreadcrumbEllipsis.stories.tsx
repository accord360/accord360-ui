import type {Meta,StoryObj} from '@storybook/react-vite';
import {BreadcrumbEllipsis} from '../../index.js';
import {BreadcrumbExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/BreadcrumbEllipsis',component:BreadcrumbEllipsis} satisfies Meta<typeof BreadcrumbEllipsis>;
type Story=StoryObj;
export const Default:Story={render:()=> <BreadcrumbExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
