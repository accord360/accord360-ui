import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';
import {SubmitButton} from "../../components/form-binding.js";
import {FormExample} from "./form.examples.js";

const meta:Meta<typeof SubmitButton>={title:'Accord360/SubmitButton',component:SubmitButton};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<FormExample/>)};
