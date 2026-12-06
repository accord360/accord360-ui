import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof FormField>={title:'Accord360/FormField',component:FormField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FormField label="Email" hint="Your verified address"><TextField type="email"/></FormField>)};
export const Invalid:Story={render:()=> <FormField label="Email" error="Enter a valid email"><TextField defaultValue="invalid"/></FormField>};