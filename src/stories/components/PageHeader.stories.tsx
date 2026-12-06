import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof PageHeader>={title:'Accord360/PageHeader',component:PageHeader};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<PageHeader title="Workspace overview" description="Reusable page heading" actions={<Button>Create connection</Button>}/>)};
