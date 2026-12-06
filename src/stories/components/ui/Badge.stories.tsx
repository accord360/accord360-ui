import type {Meta,StoryObj} from '@storybook/react-vite';
import {Badge} from '../../../components/ui/badge.js';

const meta:Meta<typeof Badge>={title:'shadcn/Badge',component:Badge};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Badge className="a360-badge a360-badge--info">Registry badge</Badge>)};
