import type {Meta,StoryObj} from '@storybook/react-vite';
import {AvatarGroupCount} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof AvatarGroupCount>={title:'shadcn/AvatarGroupCount',component:AvatarGroupCount};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
