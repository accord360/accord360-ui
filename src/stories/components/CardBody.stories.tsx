import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof CardBody>={title:'Accord360/CardBody',component:CardBody};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Card><CardBody><p>Panel content with consistent spacing.</p><Button>Continue</Button></CardBody></Card>)};
