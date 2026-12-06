import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof CardHeader>={title:'Accord360/CardHeader',component:CardHeader};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Card><CardHeader><h2>Connection settings</h2><p>Header context</p></CardHeader><CardBody>Body content</CardBody></Card>)};
