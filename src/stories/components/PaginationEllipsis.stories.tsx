import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationEllipsis} from '../../index.js';
import {PaginationExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/PaginationEllipsis',component:PaginationEllipsis} satisfies Meta<typeof PaginationEllipsis>;
type Story=StoryObj;
export const Default:Story={render:()=> <PaginationExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
