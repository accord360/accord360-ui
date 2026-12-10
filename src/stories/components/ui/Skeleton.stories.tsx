import type {Meta,StoryObj} from '@storybook/react-vite';
import {Skeleton} from '../../../components/ui/skeleton.js';

const meta:Meta<typeof Skeleton>={title:'shadcn/Skeleton',component:Skeleton};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Skeleton aria-label="Loading content" style={{width:280,height:80}} />)};
