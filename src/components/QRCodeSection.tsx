import { useCallback, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { OrnamentDivider } from './OrnamentDivider';
import { SectionFrame } from './SectionFrame';

export function QRCodeSection() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const mapsUrl = weddingConfig.venue.mapsUrl;

  const downloadQR = useCallback(() => {
    const canvas = canvasWrapRef.current?.querySelector('canvas');
    if (!canvas) return;

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = 'veranda-by-noir-directions-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <SectionFrame id="qr" tone="cream">
      <div className="text-center">
        <p className="label-caps text-muted-gold">Scan for Directions</p>
        <OrnamentDivider className="my-6" />

        <p className="mx-auto mb-8 max-w-sm font-display text-base italic text-charcoal/70">
          Point your phone camera at this code to open Google Maps.
        </p>

        <div
          ref={canvasWrapRef}
          className="mx-auto inline-block border border-emerald/15 bg-white p-4"
        >
          <QRCodeCanvas
            value={mapsUrl}
            size={200}
            level="M"
            includeMargin={false}
            bgColor="#FFFFFF"
            fgColor="#173D35"
            title="QR code linking to Veranda by Noir on Google Maps"
          />
        </div>

        <p className="mt-4 break-all font-sans text-[0.6rem] tracking-wide text-charcoal/45">
          {mapsUrl}
        </p>

        <button type="button" onClick={downloadQR} className="btn-ghost mt-8">
          <Download className="h-4 w-4 text-gold" aria-hidden="true" />
          Download QR Code
        </button>
      </div>
    </SectionFrame>
  );
}
