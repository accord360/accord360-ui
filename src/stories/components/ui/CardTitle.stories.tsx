import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../../index.js';
import {CardTitle} from "../../../components/ui/card.js";

const meta:Meta<typeof CardTitle>={title:'shadcn/CardTitle',component:CardTitle};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Card><CardTitle>CardTitle content</CardTitle></Card>)};
