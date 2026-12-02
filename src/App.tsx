import { useCallback, useEffect, useState } from 'react';
import { OpeningEnvelope } from '@/components/OpeningEnvelope';
import { HeroSection } from '@/components/HeroSection';
import { WeddingCountdown } from '@/components/WeddingCountdown';
import { ReceptionDetails } from '@/components/ReceptionDetails';
import { VenueSection } from '@/components/VenueSection';
import { RSVPSection } from '@/components/RSVPSection';
import { MusicPlayer } from '@/components/MusicPlayer';
import { Footer } from '@/components/Footer';

export default function App() {
  const [opened, setOpened] = useState(false);

  // Avoid browser restoring a mid-page scroll under the sealed envelope.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Keep the page locked at the top while the invitation is sealed.
  useEffect(() => {
    if (opened) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setOpened(true);

    // Ensure we land on the hero even after layout/paint.
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.getElementById('main-content')?.scrollIntoView({
        block: 'start',
        behavior: 'auto',
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-emerald"
      >
        Skip to invitation
      </a>

      <OpeningEnvelope isOpen={opened} onOpen={handleOpen} />

      <main
        id="main-content"
        className={`transition-opacity duration-700 ${
          opened ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!opened}
      >
        <HeroSection />
        <WeddingCountdown />
        <ReceptionDetails />
        <VenueSection />
        <RSVPSection />
        <Footer />
      </main>

      <MusicPlayer canStart={opened} />
    </div>
  );
}
