import type {Meta,StoryObj} from '@storybook/react-vite';
import {AvatarFallback} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof AvatarFallback>={title:'shadcn/AvatarFallback',component:AvatarFallback};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
