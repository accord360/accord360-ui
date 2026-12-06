import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof NavGroup>={title:'Accord360/NavGroup',component:NavGroup};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<nav aria-label="Example"><NavGroup label="Workspace"><NavItem href="#overview">Overview</NavItem></NavGroup></nav>)};
