import type {Meta,StoryObj} from '@storybook/react-vite';
import {AvatarBadge} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof AvatarBadge>={title:'shadcn/AvatarBadge',component:AvatarBadge};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
