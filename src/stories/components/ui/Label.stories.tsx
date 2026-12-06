import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../../index.js';
import {Label} from "../../../components/ui/label.js";

const meta:Meta<typeof Label>={title:'shadcn/Label',component:Label};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<div><Label htmlFor="standalone-label" className="a360-label">Account</Label><TextField id="standalone-label"/></div>)};
