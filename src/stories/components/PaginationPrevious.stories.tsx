import type {Meta,StoryObj} from '@storybook/react-vite';
import {PaginationPrevious} from '../../index.js';
import {PaginationExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/PaginationPrevious',component:PaginationPrevious} satisfies Meta<typeof PaginationPrevious>;
type Story=StoryObj;
export const Default:Story={render:()=> <PaginationExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
