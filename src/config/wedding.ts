/**
 * Central wedding invitation configuration.
 * Update values here — the entire site reads from this file.
 */

export const weddingConfig = {
  bride: {
    firstName: 'Sana',
    lastName: 'Rana',
    fullName: 'Sana Daughter of Muhammad Ramzan (Late)',
  },
  groom: {
    firstName: 'Haseeb',
    lastName: 'Ahmed Khan',
    fullName: 'Haseeb Son of Tariq Aziz (Late)',
  },
  monogram: 'S & H',

  event: {
    title: 'Wedding Reception',
    label: 'THE RECEPTION',
    /** ISO local datetime used for countdown + calendar (visitor local interpretation of Multan event). */
    dateISO: '2026-12-20T13:00:00',
    dateDisplay: '20 December 2026',
    dayDisplay: 'Sunday',
    fullDateDisplay: 'Sunday, 20 December 2026',
    timingLabel: 'Lunch',
    timeDisplay: '1:00 PM – 4:00 PM',
    startTime: '13:00',
    endTime: '16:00',
    /** Timezone for ICS calendar export */
    timeZone: 'Asia/Karachi',
  },

  venue: {
    name: 'Veranda by Noir',
    addressLine: 'MPS Road, Multan, Pakistan',
    mapsUrl: 'https://share.google/akXgxh0KD3SRtAT7r',
  },

  /**
   * WhatsApp RSVP — leave empty to keep RSVP disabled.
   * Format: country code + number, digits only (e.g. "923001234567").
   */
  whatsappNumber: '923070752398',

  /**
   * Optional background music.
   * Default file: public/audio/wedding-ambiance.wav
   * Music starts only after the guest opens the invitation.
   */
  music: {
    src: 'audio/leberch-invitation-wedding-375839.mp3',
    enabled: true,
    loop: true,
    volume: 0.4,
  },

  seo: {
    title: 'Sana & Haseeb — Wedding Reception',
    description:
      'You are cordially invited to the wedding reception of Sana Rana and Haseeb Ahmed Khan — Sunday, 20 December 2026 at Veranda by Noir, Multan.',
    siteName: 'Sana & Haseeb Wedding',
  },

  share: {
    title: 'Sana & Haseeb — Wedding Reception',
    text: 'You are invited to the wedding reception of Sana Rana & Haseeb Ahmed Khan on Sunday, 20 December 2026 at Veranda by Noir, Multan.',
  },
} as const;

export type WeddingConfig = typeof weddingConfig;

/** True when a WhatsApp number has been configured for RSVP. */
export const isRsvpEnabled = Boolean(weddingConfig.whatsappNumber.trim());
