import type {Meta,StoryObj} from '@storybook/react-vite';
import {Textarea} from '../../../components/ui/textarea.js';

const meta:Meta<typeof Textarea>={title:'shadcn/Textarea',component:Textarea};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Textarea aria-label="Notes" placeholder="Add a note…" />)};
export const Invalid:Story={render:()=><Textarea aria-label="Notes" aria-invalid defaultValue="Please revise this note" />};
export const Disabled:Story={render:()=><Textarea aria-label="Notes" disabled defaultValue="Read only workspace" />};
