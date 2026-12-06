import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof ConsoleShell>={title:'Accord360/ConsoleShell',component:ConsoleShell};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<ConsoleShell brand="Accord360" header="Team workspace" navigation={<NavGroup label="Workspace"><NavItem href="#overview" active>Overview</NavItem><NavItem href="#settings">Settings</NavItem></NavGroup>}><PageHeader title="Overview" description="Application content"/><Card><CardBody>Console content</CardBody></Card></ConsoleShell>)};
export const Mobile:Story={parameters:{viewport:{defaultViewport:'mobile1'}},render:()=> <ConsoleShell brand='Accord360' navigation={<NavItem href='#home'>Home</NavItem>}><p>Open navigation with the menu control.</p></ConsoleShell>};