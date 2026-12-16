// Datumsformat für Karten (kurz) und Artikel/Übersicht (lang), deutsch.
const short = new Intl.DateTimeFormat('de-DE', { year: 'numeric', month: 'short', day: 'numeric' });
const long = new Intl.DateTimeFormat('de-DE', { year: 'numeric', month: 'long', day: 'numeric' });
const monthYear = new Intl.DateTimeFormat('de-DE', { year: 'numeric', month: 'short' });

export function formatDate(date: Date, style: 'short' | 'long' = 'long'): string {
  return (style === 'short' ? short : long).format(date);
}

export function formatMonthYear(date: Date): string {
  return monthYear.format(date);
}

/** Wortzahl / 200, mindestens 1 Minute. */
export function readingMinutes(body: string): number {
  return Math.max(1, Math.ceil(body.split(/\s+/).length / 200));
}
