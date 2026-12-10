import type {Meta,StoryObj} from '@storybook/react-vite';
import {AvatarImage} from '../../../components/ui/avatar.js';
import {AvatarExample} from '../registry.examples.js';
const meta:Meta<typeof AvatarImage>={title:'shadcn/AvatarImage',component:AvatarImage};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<AvatarExample />)};
