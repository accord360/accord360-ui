import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof NavItem>={title:'Accord360/NavItem',component:NavItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<nav aria-label="Example"><NavItem href="#overview" active>Overview</NavItem><NavItem href="#settings">Settings</NavItem></nav>)};
