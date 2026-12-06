import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof Card>={title:'Accord360/Card',component:Card};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Card><CardHeader>Service health</CardHeader><CardBody>Operational</CardBody></Card>)};
