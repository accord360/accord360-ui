import type {Meta,StoryObj} from '@storybook/react-vite';
import {CalendarDate,I18nProvider} from '../../index.js';
export default {title:'Accord360/CalendarDate',component:CalendarDate} satisfies Meta<typeof CalendarDate>;
type Story=StoryObj;
export const Default:Story={render:()=> <CalendarDate value="2026-12-09" />};
export const German:Story={render:()=> <I18nProvider locale="de-DE"><CalendarDate value="2026-12-09" /></I18nProvider>};
