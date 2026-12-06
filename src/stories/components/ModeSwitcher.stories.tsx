import type {Meta,StoryObj} from '@storybook/react-vite';
import {ModeSwitcher,ThemeRoot} from '../../index.js';
const meta:Meta<typeof ModeSwitcher>={title:'Accord360/ModeSwitcher',component:ModeSwitcher};export default meta;type Story=StoryObj;export const Default:Story={render:()=> <ThemeRoot storageKey='storybook-mode'><ModeSwitcher/></ThemeRoot>};export const Disabled:Story={render:()=> <ThemeRoot><ModeSwitcher disabled/></ThemeRoot>};
