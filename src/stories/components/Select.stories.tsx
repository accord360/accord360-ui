import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof Select>={title:'Accord360/Select',component:Select};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FormField label="Region"><Select><option>Europe</option><option>Asia</option></Select></FormField>)};
export const Disabled:Story={render:()=> <FormField label="Region"><Select disabled><option>Managed region</option></Select></FormField>};