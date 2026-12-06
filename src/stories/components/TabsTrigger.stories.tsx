import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';
import {TabsExample} from './tabs.examples.js';

const meta:Meta<typeof TabsTrigger>={title:'Accord360/TabsTrigger',component:TabsTrigger};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TabsExample/>)};
export const DisabledAndKeyboard:Story={render:()=> <TabsExample manual/>};