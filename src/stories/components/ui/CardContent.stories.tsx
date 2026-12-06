import type {Meta,StoryObj} from '@storybook/react-vite';
import {CardContent} from '../../../components/ui/card.js';
import {Card} from '../../../components/ui/card.js';

const meta:Meta<typeof CardContent>={title:'shadcn/CardContent',component:CardContent};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Card className="a360-card"><CardContent className="a360-card-body">Registry card content</CardContent></Card>)};
