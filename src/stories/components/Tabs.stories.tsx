import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';
import {TabsExample} from './tabs.examples.js';

const meta:Meta<typeof Tabs>={title:'Accord360/Tabs',component:Tabs};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TabsExample/>)};
export const Manual:Story={render:()=> <TabsExample manual/>};