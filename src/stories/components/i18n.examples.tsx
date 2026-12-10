import { useState } from 'react';
import * as U from '../../index.js';
import { TableExample } from './table.examples.js';
import { DialogExample, SheetExample } from './registry.examples.js';
import { SecretExample } from './presentation.examples.js';
/** Pseudolocalization expands strings while preserving interpolation tokens. */
export const pseudoMessages = Object.fromEntries(Object.entries(U.englishMessages).map(([key,value])=>[key,'[!! '+value.split(/(\{\w+\})/g).map(part=>part.startsWith('{')?part:part.replace(/[aeiou]/g,c=>({a:'á',e:'ë',i:'ï',o:'ø',u:'ü'}[c]!))).join('')+' !!]'])) as U.MessageOverrides;
export function LocaleExample({rtl=false}:{rtl?:boolean}) {
 return <U.I18nProvider locale="de-DE" direction={rtl?'rtl':'ltr'} messages={pseudoMessages}><U.ThemeRoot defaultTheme="light"><LocaleContent /></U.ThemeRoot></U.I18nProvider>;
}
function LocaleContent() {
 const {t,formatNumber}=U.useI18n();const [choice,setChoice]=useState('');
 return <main style={{maxWidth:900,padding:24,margin:'0 auto'}}><h1>Internationalization preview</h1><p className="a360-hint">Pseudolocalized component copy, German number/date formatting, and an optional RTL direction. Application content stays app-owned.</p><div className="a360-actions" style={{marginBlock:24}}><U.ModeSwitcher /><U.ThemeSwitcher /></div><div style={{display:'grid',gap:24}}>
 <U.SectionPanel title="Component-owned labels"><div style={{display:'grid',gap:16}}><U.CopyValue value="public_example" label="ID" /><U.ProviderButton name="Example Identity" /><U.ChoiceField label="App-owned field label" value={choice} onChange={setChoice} options={[["example","App-owned option"]]} /><U.SidebarAccount name="Jordan Davis" accountHref="#account" signOutHref="#signout" /><U.FormFailure message="App-owned conflict message." conflict onReload={()=>{}} /><U.StatusBadge value="invite_only" /></div></U.SectionPanel>
 <U.SectionPanel title="Localized navigation and overlays"><U.Breadcrumb><U.BreadcrumbList><U.BreadcrumbItem><U.BreadcrumbLink href="#home">App page</U.BreadcrumbLink></U.BreadcrumbItem><U.BreadcrumbSeparator /><U.BreadcrumbItem><U.BreadcrumbPage>Example</U.BreadcrumbPage></U.BreadcrumbItem></U.BreadcrumbList></U.Breadcrumb><U.Pagination><U.PaginationContent><U.PaginationItem><U.PaginationPrevious href="#previous" /></U.PaginationItem><U.PaginationItem><U.PaginationNext href="#next" /></U.PaginationItem></U.PaginationContent></U.Pagination><div className="a360-actions"><DialogExample /><SheetExample /></div></U.SectionPanel>
 <U.SectionPanel title="Numbers, calendar dates, and real instants"><p data-testid="localized-number">{formatNumber(1234567.89)}</p><p>Calendar date: <U.CalendarDate value="2026-12-09" /></p><p>Instant in your browser zone: <U.DateTime value="2026-12-09T23:30:00Z" /></p><U.SelectionForm label="App-owned selection label" options={[]} submitLabel="App-owned submit label" onSubmit={async()=>({error:null})} /><TableExample empty /></U.SectionPanel>
 <U.SectionPanel title="Native server document"><SecretExample /><p className="a360-hint">Native documents receive translated visibility labels explicitly, without hydration.</p></U.SectionPanel>
 </div></main>;
}
