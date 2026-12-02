import { weddingConfig, isRsvpEnabled } from '@/config/wedding';

export interface RsvpPayload {
  guestName: string;
  guestCount: number;
  attending: 'yes' | 'no' | 'maybe';
}

const attendanceLabels: Record<RsvpPayload['attending'], string> = {
  yes: 'Joyfully Accepts',
  no: 'Respectfully Declines',
  maybe: 'Undecided',
};

export function buildWhatsAppRsvpUrl(payload: RsvpPayload): string | null {
  if (!isRsvpEnabled) return null;

  const { bride, groom, event, venue } = weddingConfig;
  const message = [
    `*Wedding RSVP*`,
    `${bride.fullName} & ${groom.fullName}`,
    ``,
    `Guest: ${payload.guestName}`,
    `Guests: ${payload.guestCount}`,
    `Attendance: ${attendanceLabels[payload.attending]}`,
    ``,
    `Event: ${event.title}`,
    `Date: ${event.fullDateDisplay}`,
    `Venue: ${venue.name}`,
  ].join('\n');

  const phone = weddingConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
