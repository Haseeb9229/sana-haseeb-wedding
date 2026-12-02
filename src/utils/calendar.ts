import { weddingConfig } from '@/config/wedding';

/** Format a date as YYYYMMDDTHHMMSS for ICS (floating local / timezone-aware). */
function formatICSDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  );
}

function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

/**
 * Build a downloadable .ics calendar invite for the reception.
 * Uses Asia/Karachi wall times via VTIMEZONE-free floating DTSTART with TZID.
 */
export function buildICSContent(): string {
  const { bride, groom, event, venue } = weddingConfig;

  const start = new Date(`${event.dateISO}`);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);

  const uid = `wedding-${bride.firstName}-${groom.firstName}-${event.dateDisplay}`
    .toLowerCase()
    .replace(/\s+/g, '-');

  const summary = `${bride.fullName} & ${groom.fullName} — ${event.title}`;
  const description = [
    `${event.title}`,
    `${event.fullDateDisplay}`,
    `${event.timingLabel}, ${event.timeDisplay}`,
    `${venue.name}`,
    `${venue.addressLine}`,
    venue.mapsUrl,
  ].join('\\n');

  const now = formatICSDate(new Date());

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SanaHaseebWedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@wedding-invitation`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=${event.timeZone}:${formatICSDate(start)}`,
    `DTEND;TZID=${event.timeZone}:${formatICSDate(end)}`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${escapeICS(`${venue.name}, ${venue.addressLine}`)}`,
    `URL:${venue.mapsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICS(): void {
  const content = buildICSContent();
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sana-haseeb-wedding-reception.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
