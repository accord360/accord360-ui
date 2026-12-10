import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import * as U from '../../index.js';
import { ActionExample, ChoiceExample, BooleanExample, ContextExample, SelectionExample, SecretExample } from './presentation.examples.js';
import { DropdownExample, SheetExample, ResizeExample, TooltipExample, ScrollExample } from './registry.examples.js';
const meta: Meta = {title:'Review/Shared components',parameters:{layout:'fullscreen'}};
export default meta;
type Story=StoryObj;
function Review() {
 const [tab,setTab]=useState('controls');
 return <main style={{maxWidth:1120,margin:'0 auto',padding:'clamp(16px,4vw,48px)'}}>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:20,flexWrap:'wrap',marginBottom:32}}><div><p style={{fontSize:12,letterSpacing:2,color:'var(--a360-accent)',fontWeight:700}}>ACCORD360 / COMPONENT REVIEW</p><h1 style={{margin:'8px 0',fontSize:'clamp(28px,4vw,40px)',letterSpacing:'-.04em'}}>Shared building blocks.</h1><p className="a360-hint">Reusable controls drawn from the Auth360 inventory. All examples use fictional data.</p></div><div className="a360-actions"><U.ModeSwitcher /><U.ThemeSwitcher /></div></div>
  <U.ConsoleBreadcrumb items={[{label:'Library',href:'#library'},{label:'Shared component review'}]} />
  <U.Tabs value={tab} onValueChange={setTab} style={{marginTop:24}}><U.TabsList aria-label="Review sections"><U.TabsTrigger value="controls">Controls & forms</U.TabsTrigger><U.TabsTrigger value="feedback">Feedback & actions</U.TabsTrigger><U.TabsTrigger value="layout">Navigation & layout</U.TabsTrigger></U.TabsList>
  <U.TabsContent value="controls"><div className="review-grid">
   <U.SectionPanel title="Field composition" description="Labels, descriptions, validation and controlled values."><div className="review-stack"><U.LabeledTextField label="Workspace name" description="A name your team will recognize." defaultValue="Design workspace" /><U.LabeledTextField label="Display name" errors={[{message:'Enter at least two characters.'}]} defaultValue="A" /><U.LabeledTextField label="Managed identifier" defaultValue="workspace_example" disabled /><ChoiceExample /><BooleanExample /></div></U.SectionPanel>
   <U.SectionPanel title="Native & sensitive presentation" description="An unhydrated password field and selectable values."><SecretExample /><div className="review-stack"><U.CopyValue label="Client ID" value="client_example_01" /><U.CopyValue label="Configuration" value={'issuer: https://identity.example.com\nclient: example'} multiline /><U.CopyValue label="Native copy field" value="explicitly-supplied-example" native /><form onSubmit={event=>event.preventDefault()}><U.ProviderButton name="Example Identity" icon={<span>◈</span>} /></form></div></U.SectionPanel>
   <U.SectionPanel title="Selection & submission" description="Async save, preserved entries and visible result."><SelectionExample /></U.SectionPanel>
   <U.SectionPanel title="Context selection" description="Presentation only; the host owns navigation."><ContextExample /><div style={{marginTop:24}}><U.Textarea aria-label="Notes" placeholder="Add workspace notes…" /></div></U.SectionPanel>
  </div></U.TabsContent>
  <U.TabsContent value="feedback"><div className="review-grid">
   <U.SectionPanel title="Status language" description="Text communicates meaning alongside color."><div className="a360-actions">{['active','pending','suspended','invite_only','revoked'].map(value=><U.StatusBadge key={value} value={value} />)}</div></U.SectionPanel>
   <U.SectionPanel title="Dialogs & menus" description="Try keyboard navigation and Escape to return focus."><div className="a360-actions"><ActionExample /><DropdownExample /><SheetExample /><TooltipExample /></div></U.SectionPanel>
   <U.SectionPanel title="Conflict recovery" description="Destructive reload requires an explicit choice."><U.FormFailure message="This record changed while you were editing." conflict onReload={()=>U.toast.success('Latest example values loaded')} /></U.SectionPanel>
   <U.SectionPanel title="Notifications" description="Transient feedback follows the active appearance."><U.Button onClick={()=>U.toast.success('Example changes saved')}>Show success notification</U.Button><U.Toaster /></U.SectionPanel>
  </div></U.TabsContent>
  <U.TabsContent value="layout"><div className="review-grid">
   <U.SectionPanel title="Account presentation" description="Hosts supply account links and sign-out controls."><U.SidebarAccount name="Jordan Davis" accountHref="#account" signOutHref="#signout" subtitle="Workspace overview" /></U.SectionPanel>
   <U.SectionPanel title="Scrollable activity" description="Contained scrolling keeps the surrounding layout stable."><ScrollExample /></U.SectionPanel>
   <div style={{gridColumn:'1 / -1'}}><U.SectionPanel title="Resizable workspace" description="Drag or use the focused separator's arrow keys."><ResizeExample /></U.SectionPanel></div>
  </div></U.TabsContent></U.Tabs>
  <p className="a360-hint" style={{marginTop:32}}>Explore individual Accord360 and shadcn stories for variants. Use the toolbar for light, dark and palette previews.</p>
  <style>{`.review-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:24px}.review-stack{display:grid;gap:20px}@media(max-width:760px){.review-grid{grid-template-columns:minmax(0,1fr)}}`}</style>
 </main>;
}
export const Overview:Story={render:()=> <Review />};
export const DarkIndigo:Story={render:()=> <U.ThemeRoot theme="dark" palette="indigo"><Review /></U.ThemeRoot>};
export const Amber:Story={render:()=> <U.ThemeRoot theme="light" palette="amber"><Review /></U.ThemeRoot>};
export const Slate:Story={render:()=> <U.ThemeRoot theme="dark" palette="slate"><Review /></U.ThemeRoot>};
