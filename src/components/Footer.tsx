import { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { shareInvitation } from '@/utils/share';
import { OrnamentDivider } from './OrnamentDivider';

export function Footer() {
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared'>('idle');
  const { bride, groom, event } = weddingConfig;

  const handleShare = async () => {
    const result = await shareInvitation();
    if (result === 'copied') {
      setShareStatus('copied');
      window.setTimeout(() => setShareStatus('idle'), 2500);
    } else if (result === 'shared') {
      setShareStatus('shared');
      window.setTimeout(() => setShareStatus('idle'), 2000);
    }
  };

  return (
    <footer className="relative bg-ivory px-5 pb-20 pt-12 text-center">
      <OrnamentDivider className="mb-8" />

      <p className="font-script text-3xl text-emerald sm:text-4xl">
        {bride.firstName} & {groom.firstName}
      </p>
      <p className="mt-3 label-caps text-muted-gold">
        {event.fullDateDisplay}
      </p>

      <button type="button" onClick={handleShare} className="btn-ghost mt-9">
        {shareStatus === 'copied' || shareStatus === 'shared' ? (
          <Check className="h-4 w-4 text-gold" aria-hidden="true" />
        ) : (
          <Share2 className="h-4 w-4 text-gold" aria-hidden="true" />
        )}
        {shareStatus === 'copied'
          ? 'Link Copied'
          : shareStatus === 'shared'
            ? 'Shared'
            : 'Share Invitation'}
      </button>

      <p className="mt-12 font-display text-sm italic text-charcoal/45">
        With love, we look forward to celebrating with you.
      </p>
    </footer>
  );
}
