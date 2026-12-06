import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../../index.js';
import {Popover,PopoverTrigger,PopoverContent,PopoverAnchor,PopoverHeader,PopoverTitle,PopoverDescription} from "../../../components/ui/popover.js";

const meta:Meta<typeof PopoverDescription>={title:'shadcn/PopoverDescription',component:PopoverDescription};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Popover><PopoverAnchor><PopoverTrigger asChild><Button>Open details</Button></PopoverTrigger></PopoverAnchor><PopoverContent className="a360-theme-popover a360-root"><PopoverHeader><PopoverTitle>Details</PopoverTitle><PopoverDescription>Accessible contextual information</PopoverDescription></PopoverHeader></PopoverContent></Popover>)};
