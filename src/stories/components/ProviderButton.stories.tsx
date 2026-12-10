import type {Meta,StoryObj} from "@storybook/react-vite";
import {ProviderButton} from "../../index.js";


const meta:Meta<typeof ProviderButton>={title:"Accord360/ProviderButton",component:ProviderButton};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<form onSubmit={event=>event.preventDefault()}><ProviderButton name="Example Identity" icon={<span>◈</span>} /></form>)};
export const Disabled:Story={render:()=>(<ProviderButton name="Example Identity" disabled />)};
