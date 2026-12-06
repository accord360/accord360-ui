import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof StatusBadge>={title:'Accord360/StatusBadge',component:StatusBadge};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<StatusBadge tone="success">Operational</StatusBadge>)};
export const Tones:Story={render:()=> <div style={{display:'flex',gap:12}}>{(['neutral','success','warning','danger','info'] as const).map(tone=><StatusBadge key={tone} tone={tone}>{tone}</StatusBadge>)}</div>};
export const LiveUpdate:Story={render:()=> <StatusBadge role='status' tone='warning'>Processing</StatusBadge>};