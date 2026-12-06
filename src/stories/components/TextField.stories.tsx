import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof TextField>={title:'Accord360/TextField',component:TextField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FormField label="Workspace name"><TextField placeholder="Workspace name"/></FormField>)};
export const Disabled:Story={render:()=> <FormField label="Managed field"><TextField disabled value="Managed"/></FormField>};
export const ReadOnly:Story={render:()=> <FormField label="Identifier"><TextField readOnly value="workspace-one"/></FormField>};