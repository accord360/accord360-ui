import type {Meta,StoryObj} from '@storybook/react-vite';
import {SidebarTrigger} from '../../index.js';
import {SidebarExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/SidebarTrigger',component:SidebarTrigger} satisfies Meta<typeof SidebarTrigger>;
type Story=StoryObj;
export const Default:Story={render:()=> <SidebarExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
