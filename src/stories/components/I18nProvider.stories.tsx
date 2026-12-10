import type {Meta,StoryObj} from '@storybook/react-vite';
import {I18nProvider} from '../../index.js';
import {LocaleExample} from './i18n.examples.js';
export default {title:'Review/Internationalization',component:I18nProvider} satisfies Meta<typeof I18nProvider>;
type Story=StoryObj;
export const Pseudolocalized:Story={render:()=> <LocaleExample />};
export const PseudolocalizedRTL:Story={render:()=> <LocaleExample rtl />};
