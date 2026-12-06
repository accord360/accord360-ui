import type {Meta,StoryObj} from '@storybook/react-vite';
import {Card} from '../../../components/ui/card.js';
import {CardContent} from '../../../components/ui/card.js';

const meta:Meta<typeof Card>={title:'shadcn/Card',component:Card};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Card className="a360-card"><CardContent className="a360-card-body">Registry card structure</CardContent></Card>)};
