import type {Meta,StoryObj} from '@storybook/react-vite';
import {CardHeader} from '../../../components/ui/card.js';
import {Card} from '../../../components/ui/card.js';

const meta:Meta<typeof CardHeader>={title:'shadcn/CardHeader',component:CardHeader};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Card className="a360-card"><CardHeader className="a360-card-header">Registry header</CardHeader></Card>)};
