import type {Meta,StoryObj} from '@storybook/react-vite';
import {Button,Card,Panel,CardBody,CardHeader,ConsoleShell,FormField,NavGroup,NavItem,PageHeader,Select,StatusBadge,TextField,ThemeRoot,ThemeSwitcher,ThemeControl,Tabs,TabsList,TabsTrigger,TabsContent} from '../../index.js';

const meta:Meta<typeof Button>={title:'Accord360/Button',component:Button};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<Button>Save changes</Button>)};
export const Variants:Story={render:()=> <div style={{display:'flex',gap:12}}>{(['primary','secondary','ghost','danger'] as const).map(variant=><Button key={variant} variant={variant}>{variant}</Button>)}</div>};
export const Loading:Story={render:()=> <Button loading>Saving</Button>};
export const Disabled:Story={render:()=> <Button disabled>Unavailable</Button>};