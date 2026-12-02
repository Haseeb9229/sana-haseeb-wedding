import { Navigation } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { OrnamentDivider } from './OrnamentDivider';
import { SectionFrame } from './SectionFrame';
import { QRCodeSection } from './QRCodeSection';

export function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <div className="bg-ivory py-14 sm:py-20">
      <SectionFrame id="venue">
        <div className="text-center">
          <p className="label-caps text-muted-gold">The Venue</p>
          <OrnamentDivider className="my-6" />

          <h2 className="font-display text-3xl text-emerald sm:text-4xl">
            {venue.name}
          </h2>
          <p className="mt-3 font-serif text-lg text-charcoal/75 sm:text-xl">
            {venue.addressLine}
          </p>

          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-9"
          >
            <Navigation className="h-4 w-4 text-gold" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </SectionFrame>

      <div className="mt-8 sm:mt-10">
        <QRCodeSection />
      </div>
    </div>
  );
}
