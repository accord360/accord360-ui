"use client";
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { useI18n } from '../i18n.js';
import { parseInstant, formatInstant, formatCalendarDate } from '../lib/date-format.js';
/** Resolve only after hydration; never consult the server's default zone for display. */
export function useBrowserTimeZone() {
  const [zone,setZone]=useState<string>();
  useEffect(()=>{
    const resolve=()=>{
      try {
        const candidate=new Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (candidate) { new Intl.DateTimeFormat('en',{timeZone:candidate}); setZone(candidate); }
        else setZone(undefined);
      } catch { setZone(undefined); }
    };
    resolve();
    window.addEventListener('pageshow',resolve);
    document.addEventListener('visibilitychange',resolve);
    return ()=>{ window.removeEventListener('pageshow',resolve); document.removeEventListener('visibilitychange',resolve); };
  },[]);
  return zone;
}
export interface DateTimeProps extends Omit<ComponentProps<'time'>,'dateTime'|'children'> {
  value: Date | number | string;
  options?: Omit<Intl.DateTimeFormatOptions,'timeZone'>;
  placeholder?: ReactNode;
}
/** Instants display in the browser's configured IANA zone, including its DST rules. */
export function DateTime({value,options,placeholder='—',...props}:DateTimeProps) {
  const {locale,t}=useI18n();
  const zone=useBrowserTimeZone();
  const date=parseInstant(value);
  let text: ReactNode=placeholder;
  if (date && zone) text=formatInstant(date,{locale,timeZone:zone,options});
  return <time lang={locale} {...props} dateTime={date?.toISOString()} aria-label={props['aria-label'] ?? (!date?t('time.invalid'):!zone?t('time.pending'):undefined)}>{text}</time>;
}
export function CalendarDate({value,options,...props}:Omit<ComponentProps<'time'>,'dateTime'|'children'> & {value:string; options?:Omit<Intl.DateTimeFormatOptions,'timeZone'>}) {
  const {locale}=useI18n();
  return <time lang={locale} {...props} dateTime={value}>{formatCalendarDate(value,{locale,options})}</time>;
}
