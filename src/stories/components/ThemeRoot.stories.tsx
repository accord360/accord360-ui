import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof ThemeRoot>={title:'Accord360/ThemeRoot',component:ThemeRoot};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ThemeRoot defaultTheme="system" style={{padding:24}}><Card><CardBody>System appearance follows your device.</CardBody></Card></ThemeRoot>)};
export const Dark:Story={render:()=> <ThemeRoot theme='dark' style={{padding:24}}><Card><CardBody>Explicit dark theme</CardBody></Card></ThemeRoot>};
export const Light:Story={render:()=> <ThemeRoot theme='light' style={{padding:24}}><Card><CardBody>Explicit light theme</CardBody></Card></ThemeRoot>};