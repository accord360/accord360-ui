import {test,expect,vi} from 'vitest';
import {render,screen,waitFor,fireEvent,act} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {renderToString,renderToStaticMarkup} from 'react-dom/server';
import {hydrateRoot} from 'react-dom/client';
import {I18nProvider,createI18n,ThemeRoot,ModeSwitcher,ThemeSwitcher,CopyValue,ProviderButton,Pagination,PaginationNext,PaginationPrevious,Dialog,DialogTrigger,DialogContent,DialogTitle,DialogDescription,SidebarAccount,DateTime,CalendarDate,formatInstant,formatCalendarDate} from '../dist/index.js';
import {SecretInput,secretVisibilityScript} from '@accord360/ui/secret-input';
import {createI18n as nativeI18n} from '@accord360/ui/messages';
const messages={ 'appearance.label':'Présentation', 'appearance.title':'Mode de couleur', 'mode.dark':'Sombre', 'close':'Fermer', 'appearance.close':'Fermer la présentation', 'copy.label':'Copier {label}', 'copy.copied':'Copié', 'provider.continue':'Continuer avec {name}', 'pagination.previous':'Précédent', 'pagination.next':'Suivant', 'pagination.previousLabel':'Page précédente', 'pagination.nextLabel':'Page suivante', 'account.signOut':'Déconnexion' };

test('English remains the default; catalog overrides are request-local and interpolate as text',()=>{
 const english=createI18n();const french=createI18n({locale:'fr-FR',messages});
 expect(english.t('close')).toBe('Close');expect(french.t('close')).toBe('Fermer');
 expect(french.t('copy.label',{label:'<img>'})).toBe('Copier <img>');
 expect(english.t('close')).toBe('Close');expect(french.formatNumber(1234567.89)).toBe(new Intl.NumberFormat('fr-FR').format(1234567.89));
 expect(createI18n({locale:'ar-EG'}).direction).toBe('rtl');
 expect(createI18n({locale:'ar-EG',direction:'ltr'}).direction).toBe('ltr');
});
test('translated mode picker includes accessible names, fallback messages and local direction on its portal',async()=>{
 const user=userEvent.setup();render(<I18nProvider locale="fr-FR" direction="rtl" messages={messages}><ThemeRoot><ModeSwitcher /></ThemeRoot></I18nProvider>);
 await user.click(screen.getByRole('button',{name:'Présentation'}));
 const radio=screen.getByRole('radio',{name:'Sombre'});expect(radio.closest('.a360-root')?.getAttribute('dir')).toBe('rtl');
 expect(radio.closest('.a360-root')?.getAttribute('lang')).toBe('fr-FR');
 screen.getByRole('radio',{name:'System'}).focus();await user.keyboard('{ArrowLeft}');
 expect(screen.getByRole('radio',{name:'Light'}).getAttribute('aria-checked')).toBe('true');
 expect(screen.getByRole('button',{name:'Fermer la présentation'}).textContent).toBe('Fermer');
});
test('caller-provided labels and custom palette names retain priority over defaults',async()=>{
 const user=userEvent.setup();const custom={id:'custom',label:'App-owned palette',light:{primary:'#176342',primaryForeground:'#ffffff',primaryHover:'#104c32',primarySoft:'#e1f1e7',secondary:'#19251e',secondaryForeground:'#ffffff',secondarySoft:'#ffffff'},dark:{primary:'#7addaa',primaryForeground:'#10251a',primaryHover:'#a1e9c3',primarySoft:'#203e2e',secondary:'#edf4ef',secondaryForeground:'#18221c',secondarySoft:'#18221c'}};
 render(<I18nProvider messages={messages}><ThemeRoot palettes={[custom]}><ModeSwitcher label="Explicit appearance" /><ThemeSwitcher /></ThemeRoot></I18nProvider>);
 screen.getByRole('button',{name:'Explicit appearance'});await user.click(screen.getByRole('button',{name:'Color palette'}));screen.getByRole('radio',{name:'App-owned palette'});
});
test('provider buttons, pagination, account and dialog close controls share the catalog',async()=>{
 const user=userEvent.setup();render(<I18nProvider locale="fr-FR" messages={messages}><ThemeRoot><ProviderButton name="Example" /><Pagination><PaginationPrevious href="#previous" /><PaginationNext href="#next" /></Pagination><SidebarAccount name="Jordan" accountHref="#account" signOutHref="#logout" /><Dialog><DialogTrigger>Open example</DialogTrigger><DialogContent className="a360-root"><DialogTitle>Example</DialogTitle><DialogDescription>App-owned description.</DialogDescription></DialogContent></Dialog></ThemeRoot></I18nProvider>);
 screen.getByRole('button',{name:'Continuer avec Example'});screen.getByRole('link',{name:'Page précédente'});screen.getByRole('link',{name:'Page suivante'});screen.getByRole('link',{name:'Déconnexion'});
 await user.click(screen.getByRole('button',{name:'Open example'}));screen.getByRole('button',{name:'Fermer'});
});
test('copy feedback uses translated accessible names and announcements',async()=>{
 const user=userEvent.setup();vi.spyOn(navigator.clipboard,'writeText').mockResolvedValue();
 render(<I18nProvider messages={messages}><CopyValue label="ID" value="public-example" /></I18nProvider>);
 await user.click(screen.getByRole('button',{name:'Copier ID'}));expect(screen.getByRole('status').textContent).toBe('Copié');
});
test('native secret labels come from the pure catalog and the fixed enhancement contains no English grammar',()=>{
 const catalog=nativeI18n({locale:'fr-FR',messages:{'secret.show':'Afficher {label}','secret.hide':'Masquer {label}'}});
 const host=document.createElement('div');document.body.append(host);
 host.innerHTML=renderToStaticMarkup(<SecretInput id="native-localized" label="mot de passe" showLabel={catalog.t('secret.show',{label:'mot de passe'})} hideLabel={catalog.t('secret.hide',{label:'mot de passe'})} />);
 new Function(secretVisibilityScript)();const toggle=host.querySelector('button')!;expect(toggle.getAttribute('aria-label')).toBe('Afficher mot de passe');toggle.click();expect(toggle.getAttribute('aria-label')).toBe('Masquer mot de passe');host.remove();
});

test('instant formatting requires an explicit zone and preserves the source date',()=>{
 const value=new Date('2026-12-09T23:30:00Z');const options={year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'} as const;
 expect(formatInstant(value,{locale:'en-GB',timeZone:'Asia/Kolkata',options})).toContain('10/12/2026');
 expect(formatInstant(value,{locale:'en-GB',timeZone:'America/Los_Angeles',options})).toContain('09/12/2026');
 expect(value.toISOString()).toBe('2026-12-09T23:30:00.000Z');
 expect(()=>formatInstant('2026-12-09',{timeZone:'UTC'})).toThrow();
 expect(()=>formatInstant(value,{timeZone:''})).toThrow();
});
test('IANA rules handle spring gaps and repeated fall hours without manual offsets',()=>{
 const options={hour:'numeric',minute:'2-digit',timeZoneName:'short'} as const;
 const fmt=(value:string)=>formatInstant(value,{locale:'en-US',timeZone:'America/Los_Angeles',options});
 expect(fmt('2026-03-08T09:59:00Z')).toBe('1:59 AM PST');expect(fmt('2026-03-08T10:01:00Z')).toBe('3:01 AM PDT');
 expect(fmt('2026-11-01T08:30:00Z')).toBe('1:30 AM PDT');expect(fmt('2026-11-01T09:30:00Z')).toBe('1:30 AM PST');
});
test('calendar dates keep their day and reject impossible values',()=>{
 expect(formatCalendarDate('2026-12-09',{locale:'en-GB',options:{year:'numeric',month:'2-digit',day:'2-digit'}})).toBe('09/12/2026');
 expect(()=>formatCalendarDate('2026-02-30')).toThrow();
 render(<I18nProvider locale="de-DE"><CalendarDate value="2026-12-09" /></I18nProvider>);expect(screen.getByText('9. Dez. 2026').getAttribute('datetime')).toBe('2026-12-09');
});
test('server render emits a stable placeholder even if a server default zone exists',()=>{
 const html=renderToString(<DateTime value="2026-12-09T23:30:00Z" />);
 expect(html).toContain('Local time unavailable');expect(html).toContain('>—</time>');expect(html).not.toContain('11:30');
});
test('hydration starts with the server placeholder then uses the browser zone without mismatch warnings',async()=>{
 const original=new Intl.DateTimeFormat().resolvedOptions();vi.spyOn(Intl.DateTimeFormat.prototype,'resolvedOptions').mockReturnValue({...original,timeZone:'Asia/Kolkata'});
 const element=<DateTime value="2026-12-09T23:30:00Z" options={{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}} />;
 const host=document.createElement('div');host.innerHTML=renderToString(element);document.body.append(host);expect(host.textContent).toBe('—');
 const recover=vi.fn();let root!:ReturnType<typeof hydrateRoot>;
 await act(async()=>{root=hydrateRoot(host,element,{onRecoverableError:recover});});
 expect(host.textContent).toContain('12/10/2026');expect(host.textContent).toContain('05:00');expect(recover).not.toHaveBeenCalled();
 await act(async()=>root.unmount());host.remove();
});
test('unavailable browser zones retain a placeholder and can resolve on page restoration',async()=>{
 const original=new Intl.DateTimeFormat().resolvedOptions();const zone=vi.spyOn(Intl.DateTimeFormat.prototype,'resolvedOptions').mockReturnValue({...original,timeZone:undefined as unknown as string});
 render(<DateTime value="2026-12-09T23:30:00Z" />);expect(screen.getByLabelText('Local time unavailable').textContent).toBe('—');
 zone.mockReturnValue({...original,timeZone:'America/Los_Angeles'});fireEvent(window,new Event('pageshow'));
 await waitFor(()=>expect(document.querySelector('time')?.textContent).toContain('PST'));
});
