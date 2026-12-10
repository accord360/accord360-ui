/** Explicit offsets distinguish real instants from calendar-only/local wall dates. */
export function parseInstant(value: Date | number | string): Date | undefined {
  if (typeof value === 'string' && !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(value)) return undefined;
  const date = new Date(value instanceof Date ? value.getTime() : value);
  return Number.isFinite(date.getTime()) ? date : undefined;
}
export const instantFormat: Intl.DateTimeFormatOptions = { year:'numeric', month:'short', day:'numeric', hour:'numeric', minute:'2-digit', timeZoneName:'short' };
/** A zone is required: this helper never falls back to the server's local zone. */
export function formatInstant(value: Date | number | string, { locale = 'en', timeZone, options = {} }: {locale?: string; timeZone: string; options?: Omit<Intl.DateTimeFormatOptions, 'timeZone'>}) {
  const date = parseInstant(value);
  if (!date || !timeZone) throw new RangeError('An instant and an explicit IANA time zone are required.');
  return new Intl.DateTimeFormat(locale, { ...(Object.keys(options).length ? options : instantFormat), timeZone }).format(date);
}
/** Format a calendar-only date without shifting it into another calendar day. */
export function formatCalendarDate(value: string, {locale='en', options={year:'numeric',month:'short',day:'numeric'}}: {locale?:string;options?: Omit<Intl.DateTimeFormatOptions,'timeZone'>} = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new RangeError('Expected a calendar date in YYYY-MM-DD form.');
  const date=new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10)!==value) throw new RangeError('Invalid calendar date.');
  return new Intl.DateTimeFormat(locale,{...options,timeZone:'UTC'}).format(date);
}
