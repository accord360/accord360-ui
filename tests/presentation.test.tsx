import { test, expect, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';
import { useState } from 'react';
import { ThemeRoot, CopyValue, LabeledTextField, BooleanField, ChoiceField, SelectionForm, FormFailure, ActionDialog, DetailActionDialog, StatusBadge, ConsoleBreadcrumb, SidebarAccount, ContextSwitcher } from '../dist/index.js';
import { SecretInput, secretVisibilityScript } from '@accord360/ui/secret-input';

test('copy reports success, resets on value changes and exposes a selectable failure fallback', async()=>{
 const user=userEvent.setup();
 const writeText=vi.spyOn(navigator.clipboard,'writeText').mockResolvedValue();
 const view=render(<ThemeRoot><CopyValue value="first" /></ThemeRoot>);
 await user.click(screen.getByRole('button',{name:'Copy value'}));
 expect(writeText).toHaveBeenCalledWith('first');
 expect(screen.getByRole('status').textContent).toBe('Copied');
 view.rerender(<ThemeRoot><CopyValue value="second" /></ThemeRoot>);
 expect(screen.getByRole('status').textContent).toBe('Copy');
 writeText.mockRejectedValueOnce(new Error('Unavailable'));
 await user.click(screen.getByRole('button',{name:'Copy value'}));
 expect((screen.getByRole('textbox',{name:'Value to copy'}) as HTMLInputElement).value).toBe('second');
});
test('copy ignores a stale clipboard completion after the supplied value changes',async()=>{
 const user=userEvent.setup();let finish!:()=>void;
 vi.spyOn(navigator.clipboard,'writeText').mockImplementation(()=>new Promise<void>(resolve=>{finish=resolve;}));
 const view=render(<CopyValue value="old" />);
 await user.click(screen.getByRole('button',{name:'Copy value'}));
 view.rerender(<CopyValue value="new" />);finish();
 await waitFor(()=>expect(screen.getByRole('status').textContent).toBe('Copy'));
});
test('native copy presentation is selectable and contains no interactive copy button',()=>{
 const view=render(<CopyValue label="Configuration" value={'one\ntwo'} native multiline />);
 const field=screen.getByRole('textbox',{name:'Configuration'}) as HTMLTextAreaElement;
 expect(field.readOnly).toBe(true);expect(field.rows).toBe(2);expect(view.queryByRole('button')).toBeNull();
});
test('labeled fields preserve caller descriptions and connect visible errors',()=>{
 render(<><p id="external">Required by your organization.</p><LabeledTextField label="Name" description="Public display name." aria-describedby="external" errors={[undefined,{message:'Enter a name.'}]} /></>);
 const input=screen.getByRole('textbox',{name:'Name'});
 const ids=input.getAttribute('aria-describedby')!.split(' ');
 expect(ids.map(id=>document.getElementById(id)?.textContent).join(' ')).toContain('Enter a name.');
 expect(ids).toContain('external');expect(input.getAttribute('aria-invalid')).toBe('true');
});
test('boolean field is controlled and keyboard operable with a linked description',async()=>{
 const user=userEvent.setup();const changed=vi.fn();
 render(<BooleanField label="Notifications" description="Send updates." value={false} onChange={changed} />);
 const control=screen.getByRole('checkbox',{name:'Notifications'});control.focus();await user.keyboard(' ');
 expect(changed).toHaveBeenCalledWith(true);expect(control.getAttribute('aria-checked')).toBe('false');
 expect(document.getElementById(control.getAttribute('aria-describedby')!)?.textContent).toBe('Send updates.');
});
test('choice field links validation and forwards dark palette to its portal',async()=>{
 const user=userEvent.setup();const changed=vi.fn();
 render(<ThemeRoot theme="dark" palette="amber"><ChoiceField label="Role" value="member" onChange={changed} options={[["member","Member"],["admin","Administrator"]]} errors={[{message:'Choose an allowed role.'}]} /></ThemeRoot>);
 const control=screen.getByRole('combobox',{name:'Role'});control.focus();await user.keyboard('{ArrowDown}');
 const list=screen.getByRole('listbox');const root=list.closest('.a360-root')!;
 expect(root.getAttribute('data-accord-theme')).toBe('dark');expect(root.getAttribute('data-accord-palette')).toBe('amber');
 await user.keyboard('{End}{Enter}');expect(changed).toHaveBeenCalledWith('admin');
 expect(control.getAttribute('aria-invalid')).toBe('true');
});
test('conflict reload requires confirmation and cancel restores trigger focus',async()=>{
 const user=userEvent.setup();const reload=vi.fn();render(<ThemeRoot><FormFailure message="Record changed." conflict onReload={reload} /></ThemeRoot>);
 const trigger=screen.getByRole('button',{name:'Reload Current Values'});await user.click(trigger);
 expect(screen.getByRole('alertdialog').getAttribute('aria-describedby')).toBeTruthy();
 await user.click(screen.getByRole('button',{name:'Keep Editing'}));expect(reload).not.toHaveBeenCalled();
 expect(document.activeElement).toBe(trigger);
 await user.click(trigger);await user.click(screen.getByRole('button',{name:'Discard and Reload'}));expect(reload).toHaveBeenCalledTimes(1);
});
test('controlled action dialog preserves host state, traps focus and returns focus after Escape',async()=>{
 const user=userEvent.setup();
 function Example(){const [open,setOpen]=useState(false);return <ThemeRoot><ActionDialog label="Edit name" description="Change this example." open={open} onOpenChange={setOpen}><LabeledTextField label="Name" /></ActionDialog></ThemeRoot>;}
 render(<Example />);const trigger=screen.getByRole('button',{name:'Edit name'});await user.click(trigger);
 const dialog=screen.getByRole('dialog',{name:'Edit name'});expect(dialog.contains(document.activeElement)).toBe(true);
 await user.keyboard('{Shift>}{Tab}{/Shift}');expect(dialog.contains(document.activeElement)).toBe(true);
 await user.keyboard('{Escape}');expect(screen.queryByRole('dialog')).toBeNull();expect(document.activeElement).toBe(trigger);
});
test('detail dialog closes through its render callback',async()=>{
 const user=userEvent.setup();render(<ThemeRoot><DetailActionDialog action="Edit" title="Edit record" description="Example edit.">{close=><button onClick={close}>Done</button>}</DetailActionDialog></ThemeRoot>);
 await user.click(screen.getByRole('button',{name:'Edit'}));await user.click(screen.getByRole('button',{name:'Done'}));expect(screen.queryByRole('dialog')).toBeNull();
});
test('selection form prevents empty submission and retains selected values on a failed save',async()=>{
 const user=userEvent.setup();const save=vi.fn().mockRejectedValue(new Error('Offline'));
 render(<ThemeRoot><SelectionForm label="Role" options={[["member","Member"]]} submitLabel="Save" onSubmit={save} /></ThemeRoot>);
 fireEvent.submit(screen.getByRole('button',{name:'Save'}).closest('form')!);
 await screen.findByRole('alert');
 await waitFor(()=>expect((screen.getByRole('combobox',{name:'Role'}) as HTMLButtonElement).disabled).toBe(false));
 expect(save).not.toHaveBeenCalled();
 const select=screen.getByRole('combobox',{name:'Role'});select.focus();await user.keyboard('{ArrowDown}');await user.click(screen.getByRole('option',{name:'Member'}));
 expect(select.textContent).toContain('Member');
 await user.click(screen.getByRole('button',{name:'Save'}));
 await waitFor(()=>expect(screen.getByRole('status').textContent).toBe('Unable to save. Try again.'));
 expect(select.textContent).toContain('Member');
});
test('selection form disables unavailable choices',()=>{
 render(<ThemeRoot><SelectionForm label="Role" options={[]} submitLabel="Save" onSubmit={vi.fn()} /></ThemeRoot>);
 expect((screen.getByRole('button',{name:'Save'}) as HTMLButtonElement).disabled).toBe(true);
});
test('native password enhancement toggles visibility without changing values and remasks on pageshow',()=>{
 const host=document.createElement('div');document.body.append(host);
 host.innerHTML=renderToStaticMarkup(<SecretInput id="password" label="Password" defaultValue="typed-by-user" />);
 const input=host.querySelector('input')!;const button=host.querySelector('button')!;
 expect(button.hidden).toBe(true);new Function(secretVisibilityScript)();
 expect(button.hidden).toBe(false);button.click();expect(input.type).toBe('text');expect(input.value).toBe('typed-by-user');expect(button.getAttribute('aria-pressed')).toBe('true');
 window.dispatchEvent(new Event('pageshow'));expect(input.type).toBe('password');expect(button.getAttribute('aria-label')).toBe('Show password');host.remove();
});
test('status values retain compatibility and explicit children/tone take priority',()=>{
 const view=render(<StatusBadge value="invite_only" />);expect(view.container.textContent).toBe('Invitation only');
 view.rerender(<StatusBadge value="active" tone="warning">Review needed</StatusBadge>);expect(view.container.textContent).toBe('Review needed');expect(view.container.querySelector('.a360-badge--warning')).not.toBeNull();
});
test('breadcrumb exposes current location and account presentation accepts native sign-out',()=>{
 render(<><ConsoleBreadcrumb items={[{label:'Workspaces',href:'/workspaces'},{label:'Settings'}]} /><SidebarAccount name="Avery Kim" accountHref="/account" signOutHref="/logout" signOutControl={<form method="post" action="/logout"><button>Sign out</button></form>} /></>);
 expect(screen.getByText('Settings').getAttribute('aria-current')).toBe('page');expect(screen.getByRole('link',{name:/Avery Kim/}).getAttribute('href')).toBe('/account');expect(screen.getByRole('button',{name:'Sign out'}).closest('form')?.method).toBe('post');
});
test('context selection requests a host change without performing navigation',async()=>{
 const user=userEvent.setup();const changed=vi.fn();render(<ThemeRoot><ContextSwitcher label="Workspace" value="one" options={[{id:'one',name:'One'},{id:'two',name:'Two'}]} onChange={changed} /></ThemeRoot>);
 screen.getByRole('combobox',{name:'Workspace'}).focus();await user.keyboard('{ArrowDown}{End}{Enter}');expect(changed).toHaveBeenCalledWith('two');
});
