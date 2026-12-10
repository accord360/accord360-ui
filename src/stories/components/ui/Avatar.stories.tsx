import type {Meta,StoryObj} from '@storybook/react-vite';
import {Avatar} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof Avatar>={title:'shadcn/Avatar',component:Avatar};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
