import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../../index.js';
import {CardAction} from "../../../components/ui/card.js";

const meta:Meta<typeof CardAction>={title:'shadcn/CardAction',component:CardAction};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Card><CardAction>CardAction content</CardAction></Card>)};
