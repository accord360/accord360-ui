import type {Meta,StoryObj} from '@storybook/react-vite';
import {Pagination} from '../../index.js';
import {PaginationExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/Pagination',component:Pagination} satisfies Meta<typeof Pagination>;
type Story=StoryObj;
export const Default:Story={render:()=> <PaginationExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
