import type {Meta,StoryObj} from '@storybook/react-vite';
import {SidebarRail} from '../../index.js';
import {SidebarExample} from './registry.examples.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Accord360/SidebarRail',component:SidebarRail} satisfies Meta<typeof SidebarRail>;
type Story=StoryObj;
export const Default:Story={render:()=> <SidebarExample />};
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
