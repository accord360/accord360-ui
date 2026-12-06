import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';
import {TablePagination} from "../../components/data-table.js";
import {TableExample} from "./table.examples.js";

const meta:Meta<typeof TablePagination>={title:'Accord360/TablePagination',component:TablePagination};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<TableExample/>)};
export const Empty:Story={render:()=> <TableExample empty/>};