import type {Meta,StoryObj} from '@storybook/react-vite';
import {TabsTrigger} from '../../../components/ui/tabs.js';
import {Tabs as Root,TabsList as List,TabsTrigger as Trigger,TabsContent as Content} from '../../../components/ui/tabs.js';

const meta:Meta<typeof TabsTrigger>={title:'shadcn/TabsTrigger',component:TabsTrigger};export default meta;type Story=StoryObj;export const Default:Story={render:()=>(<Root defaultValue="one" className="a360-tabs"><List className="a360-tabs-list" aria-label="Registry example"><Trigger className="a360-tabs-trigger" value="one">First</Trigger><Trigger className="a360-tabs-trigger" value="two">Second</Trigger><Trigger className="a360-tabs-trigger" value="disabled" disabled>Disabled</Trigger></List><Content className="a360-tabs-content" value="one">First content</Content><Content className="a360-tabs-content" value="two">Second content</Content></Root>)};
