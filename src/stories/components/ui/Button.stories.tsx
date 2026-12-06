import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button} from '../../../components/ui/button.js';

const meta:Meta<typeof Button>={title:'shadcn/Button',component:Button};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Button className="a360-button a360-button--primary a360-button--md">Registry button</Button>)};
export const Disabled:Story={render:()=> <Button disabled className="a360-button">Disabled registry button</Button>};