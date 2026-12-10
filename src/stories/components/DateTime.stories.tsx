import type {Meta,StoryObj} from '@storybook/react-vite';
import {DateTime,CalendarDate} from '../../index.js';
export default {title:'Accord360/DateTime',component:DateTime} satisfies Meta<typeof DateTime>;
type Story=StoryObj;
export const BrowserTimeZone:Story={render:()=> <div><h1>Time in your browser zone</h1><p>Stored instant: 2026-12-09T23:30:00Z</p><DateTime value="2026-12-09T23:30:00Z" /><p>Calendar date remains <CalendarDate value="2026-12-09" />.</p></div>};
export const DaylightSaving:Story={render:()=> <div><h1>Daylight-saving boundaries</h1><p>Before spring transition: <DateTime value="2026-03-08T09:59:00Z" /></p><p>After spring transition: <DateTime value="2026-03-08T10:01:00Z" /></p><p>First fall occurrence: <DateTime value="2026-11-01T08:30:00Z" /></p><p>Second fall occurrence: <DateTime value="2026-11-01T09:30:00Z" /></p></div>};
export const InvalidInstant:Story={render:()=> <DateTime value="2026-12-09" />};
