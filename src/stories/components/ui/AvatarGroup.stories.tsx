import type {Meta,StoryObj} from '@storybook/react-vite';
import {AvatarGroup} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof AvatarGroup>={title:'shadcn/AvatarGroup',component:AvatarGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
