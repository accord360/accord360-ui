import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../../index.js';
import {RadioGroup,RadioGroupItem} from "../../../components/ui/radio-group.js";

const meta:Meta<typeof RadioGroupItem>={title:'shadcn/RadioGroupItem',component:RadioGroupItem};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<RadioGroup defaultValue="one" aria-label="Example choice"><label><RadioGroupItem className="a360-control" value="one"/> First choice</label><label><RadioGroupItem className="a360-control" value="two"/> Second choice</label><label><RadioGroupItem value="disabled" disabled/> Disabled choice</label></RadioGroup>)};
