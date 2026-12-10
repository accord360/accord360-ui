import type {Meta,StoryObj} from '@storybook/react-vite';
import {SheetContent} from '../../index.js';
import {SheetExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/SheetContent',component:SheetContent} satisfies Meta<typeof SheetContent>;
type Story=StoryObj;
export const Default:Story={render:()=> <SheetExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
