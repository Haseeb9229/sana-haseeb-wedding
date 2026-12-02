import { CalendarPlus } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { downloadICS } from '@/utils/calendar';
import { AnimatedFlorals } from './AnimatedFlorals';
import { OrnamentDivider } from './OrnamentDivider';
import { SectionFrame } from './SectionFrame';

export function ReceptionDetails() {
  const { event, venue } = weddingConfig;

  return (
    <div className="relative overflow-hidden bg-cream/60 py-14 sm:py-20">
      <AnimatedFlorals variant="section" />
      <SectionFrame id="reception">
        <div className="text-center">
          <p className="label-caps text-muted-gold">{event.label}</p>

          <OrnamentDivider className="my-7" />

          <h2 className="font-display text-2xl tracking-[0.04em] text-emerald sm:text-3xl">
            {event.fullDateDisplay.toUpperCase()}
          </h2>

          <div className="mx-auto my-9 h-px w-24 bg-gold/50" aria-hidden="true" />

          <p className="label-caps text-emerald">{event.timingLabel}</p>
          <p className="mt-3 font-serif text-2xl tracking-wide text-charcoal sm:text-3xl">
            {event.timeDisplay}
          </p>

          <OrnamentDivider className="my-9" />

          <h3 className="font-serif text-2xl tracking-[0.16em] text-emerald sm:text-3xl">
            {venue.name.toUpperCase()}
          </h3>
          <p className="mt-3 font-display text-base italic text-charcoal/70 sm:text-lg">
            {venue.addressLine.replace(', Pakistan', '').toUpperCase()}
          </p>

          <button type="button" onClick={downloadICS} className="btn-ghost mt-10">
            <CalendarPlus className="h-4 w-4 text-gold" aria-hidden="true" />
            Add to Calendar
          </button>
        </div>
      </SectionFrame>
    </div>
  );
}
