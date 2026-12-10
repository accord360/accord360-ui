/// <reference types="vite/client" />
import { useState, useEffect } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as U from '../../index.js';
import css from '../../theme.css?raw';
export function ActionExample({destructive=false}:{destructive?:boolean}) { const [open,setOpen]=useState(false); return <U.ActionDialog destructive={destructive} label={destructive?"Remove access":"Edit workspace"} description="Update the presentation name. This example saves no data." open={open} onOpenChange={setOpen}><U.LabeledTextField label="Name" defaultValue="Design workspace" /><U.Button onClick={()=>setOpen(false)}>Save changes</U.Button></U.ActionDialog>; }
export function FailureExample() { const [message,setMessage]=useState<string|null>('This record changed while you were editing.');return <U.FormFailure message={message} conflict onReload={()=>setMessage(null)} />; }
export function ChoiceExample({error=false,disabled=false}:{error?:boolean;disabled?:boolean}) { const [value,setValue]=useState('member');return <U.ChoiceField label="Role" description="Choose the access level for this example." value={value} onChange={setValue} disabled={disabled} options={[["member","Member"],["admin","Administrator"]]} errors={error?[{message:'Choose an allowed role.'}]:[]} />; }
export function BooleanExample({disabled=false,error=false}:{disabled?:boolean;error?:boolean}) { const [value,setValue]=useState(false);return <U.BooleanField label="Enable notifications" description="Receive updates about this workspace." value={value} onChange={setValue} disabled={disabled} errors={error?[{message:'Confirm your choice.'}]:[]} />; }
export function ContextExample({empty=false}:{empty?:boolean}) { const [value,setValue]=useState('design');return <U.ContextSwitcher label="Workspace" value={value} onChange={setValue} options={empty?[]:[{id:'design',name:'Design workspace'},{id:'operations',name:'Operations'}]} />; }
export function SelectionExample({fail=false,empty=false}:{fail?:boolean;empty?:boolean}) { return <U.SelectionForm label="Member role" options={empty?[]:[["member","Member"],["admin","Administrator"]]} submitLabel="Save role" onSubmit={async()=>{await new Promise(resolve=>setTimeout(resolve,600));return {error:fail?'Unable to save this role. Try again.':null};}} />; }
/** A separate non-hydrated document exercises the actual native enhancement. */
export function SecretExample({disabled=false,enhance=true}:{disabled?:boolean;enhance?:boolean}) {
 const appearance=U.useThemeAttributes();
 const {t,locale,direction}=U.useI18n();
 const markup=renderToStaticMarkup(<main {...appearance} style={{...appearance.style,padding:20,minHeight:"100vh"}}><label htmlFor="native-password">Password</label><U.SecretInput id="native-password" label="Password" showLabel={t("secret.show",{label:"password"})} hideLabel={t("secret.hide",{label:"password"})} autoComplete="new-password" disabled={disabled} placeholder="Enter a password" /><p className="a360-hint">Visibility enhancement never reads or stores the input value.</p></main>);
 return <iframe title="Native password field" style={{width:'100%',height:190,border:0}} srcDoc={`<!doctype html><html lang="${locale}" dir="${direction}"><head><title>Password field example</title><style>body{margin:0}${css}</style></head><body>${markup}${enhance?`<script>${U.secretVisibilityScript}</script>`:""}</body></html>`} />;
}

export function CopyFailureExample() {
 useEffect(()=>{const clipboard=navigator.clipboard;const original=clipboard.writeText;clipboard.writeText=async()=>{throw new Error('Example clipboard unavailable');};return ()=>{clipboard.writeText=original;};},[]);
 return <div className="review-stack"><p className="a360-hint">Copy is unavailable in this example. Activate the button to reveal the selectable fallback.</p><U.CopyValue value="public-example-value" /></div>;
}
