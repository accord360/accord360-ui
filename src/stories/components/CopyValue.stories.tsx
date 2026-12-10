import type {Meta,StoryObj} from "@storybook/react-vite";
import {CopyValue} from "../../index.js";


const meta:Meta<typeof CopyValue>={title:"Accord360/CopyValue",component:CopyValue};
export default meta;
type Story=StoryObj;
export const Default:Story={render:()=>(<CopyValue label="Public client ID" value="client_example_01" />)};
export const Multiline:Story={render:()=>(<CopyValue label="Configuration" value={"issuer: https://identity.example.com\nclient: example"} multiline />)};
export const Compact:Story={render:()=>(<CopyValue value="client_example_01" />)};
export const Native:Story={render:()=>(<CopyValue label="Value to copy" value="example-visible-once" native />)};
export const NativeMultiline:Story={render:()=>(<CopyValue label="Configuration" value={"issuer: example\nclient: example"} native multiline />)};

import {CopyFailureExample} from "./presentation.examples.js";
export const ClipboardUnavailable:Story={render:()=> <CopyFailureExample />};
