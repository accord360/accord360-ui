import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';
import {FormTextField} from "../../components/form-binding.js";
import {FormExample} from "./form.examples.js";

const meta:Meta<typeof FormTextField>={title:'Accord360/FormTextField',component:FormTextField};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FormExample/>)};
