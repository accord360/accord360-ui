import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogFooter} from '../../index.js';
import {DialogExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/DialogFooter',component:DialogFooter} satisfies Meta<typeof DialogFooter>;
type Story=StoryObj;
export const Default:Story={render:()=> <DialogExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
