import type {Meta,StoryObj} from '@storybook/react-vite';
import {Input} from '../../../components/ui/input.js';

const meta:Meta<typeof Input>={title:'shadcn/Input',component:Input};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<label>Registry input<Input className="a360-control" placeholder="Enter a value"/></label>)};
export const Invalid:Story={render:()=> <Input aria-label="Invalid input" aria-invalid className="a360-control"/>};