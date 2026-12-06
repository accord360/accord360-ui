import type {Meta,StoryObj} from '@storybook/react-vite';import {Separator} from '../../../components/ui/separator.js';
const meta:Meta<typeof Separator>={title:'shadcn/Separator',component:Separator};export default meta;export const Default:StoryObj={render:()=>(<div>First section<Separator/><p>Second section</p></div>)};
