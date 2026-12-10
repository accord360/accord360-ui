"use client";
import type { ComponentProps } from 'react';
import { X } from 'lucide-react';
import { DialogContent as RegistryDialogContent, DialogFooter as RegistryDialogFooter, DialogClose } from './ui/dialog.js';
import { SheetContent as RegistrySheetContent, SheetClose } from './ui/sheet.js';
import { Button } from './ui/button.js';
import { useI18n } from '../i18n.js';
/** Keep canonical focus/portal behavior while replacing upstream's fixed close copy. */
export function DialogContent({children,showCloseButton=true,...props}:ComponentProps<typeof RegistryDialogContent>) {
  const {t,direction}=useI18n();
  return <RegistryDialogContent dir={direction} {...props} showCloseButton={false}>{children}{showCloseButton && <DialogClose className="a360-dialog-dismiss" aria-label={t('close')}><X aria-hidden size={16} /></DialogClose>}</RegistryDialogContent>;
}
export function DialogFooter({children,showCloseButton=false,...props}:ComponentProps<typeof RegistryDialogFooter>) {
  const {t}=useI18n();
  return <RegistryDialogFooter {...props} showCloseButton={false}>{children}{showCloseButton && <DialogClose asChild><Button variant="outline">{t('close')}</Button></DialogClose>}</RegistryDialogFooter>;
}
export function SheetContent({children,showCloseButton=true,side='right',...props}:ComponentProps<typeof RegistrySheetContent>) {
  const {t,direction}=useI18n();
  return <RegistrySheetContent dir={direction} data-side={side} {...props} side={side} showCloseButton={false}>{children}{showCloseButton && <SheetClose className="a360-dialog-dismiss" aria-label={t('close')}><X aria-hidden size={16} /></SheetClose>}</RegistrySheetContent>;
}
