import { useState } from 'react';
import type { FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { isRsvpEnabled } from '@/config/wedding';
import { buildWhatsAppRsvpUrl } from '@/utils/whatsapp';
import { OrnamentDivider } from './OrnamentDivider';
import { SectionFrame } from './SectionFrame';

type Attendance = 'yes' | 'no' | 'maybe';

export function RSVPSection() {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [attending, setAttending] = useState<Attendance>('yes');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isRsvpEnabled) return;

    const url = buildWhatsAppRsvpUrl({
      guestName: guestName.trim(),
      guestCount,
      attending,
    });

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-cream/70 py-14 sm:py-20">
      <SectionFrame id="rsvp">
        <div className="text-center">
          <p className="label-caps text-muted-gold">Kindly Respond</p>
          <OrnamentDivider className="my-6" />
          <h2 className="font-display text-3xl text-emerald sm:text-4xl">RSVP</h2>
          <p className="mx-auto mt-4 max-w-md font-display text-base italic text-charcoal/70 sm:text-lg">
            We would be honoured by your presence. Please let us know if you will
            join the celebration.
          </p>
        </div>

        {!isRsvpEnabled ? (
          <div
            className="mt-8 border border-emerald/15 bg-ivory px-5 py-6 text-center"
            role="status"
          >
            <p className="font-display text-lg text-charcoal">
              RSVP will open once the host configures a WhatsApp number.
            </p>
            <p className="mt-3 label-caps text-[0.58rem] text-charcoal/50">
              Set <code className="text-emerald">whatsappNumber</code> in{' '}
              <code className="text-emerald">src/config/wedding.ts</code>
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 max-w-md space-y-5 text-left"
          >
            <label className="block">
              <span className="mb-2 block label-caps text-charcoal/55">
                Guest Name
              </span>
              <input
                required
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="field-input"
                placeholder="Your full name"
                autoComplete="name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block label-caps text-charcoal/55">
                Number of Guests
              </span>
              <input
                required
                type="number"
                min={1}
                max={20}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="field-input"
              />
            </label>

            <fieldset>
              <legend className="mb-3 label-caps text-charcoal/55">
                Will you attend?
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    { value: 'yes', label: 'Joyfully Accept' },
                    { value: 'no', label: 'Respectfully Decline' },
                    { value: 'maybe', label: 'Undecided' },
                  ] as const
                ).map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer border px-3 py-3 text-center font-serif text-sm transition ${
                      attending === option.value
                        ? 'border-emerald bg-emerald text-ivory'
                        : 'border-emerald/15 bg-ivory text-charcoal/75 hover:border-emerald/35'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attending === option.value}
                      onChange={() => setAttending(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="btn-primary w-full">
              <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
              Send via WhatsApp
            </button>
          </form>
        )}
      </SectionFrame>
    </div>
  );
}
