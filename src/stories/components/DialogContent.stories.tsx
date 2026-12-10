import type {Meta,StoryObj} from '@storybook/react-vite';
import {DialogContent} from '../../index.js';
import {DialogExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/DialogContent',component:DialogContent} satisfies Meta<typeof DialogContent>;
type Story=StoryObj;
export const Default:Story={render:()=> <DialogExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
