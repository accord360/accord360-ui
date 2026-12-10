import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationNext} from '../../index.js';
import {PaginationExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/PaginationNext',component:PaginationNext} satisfies Meta<typeof PaginationNext>;
type Story=StoryObj;
export const Default:Story={render:()=> <PaginationExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
