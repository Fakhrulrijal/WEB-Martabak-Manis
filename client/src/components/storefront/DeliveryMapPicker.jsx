import { useState } from 'react';
import { DEFAULT_COORDS } from '../../utils/constants';

export function DeliveryMapPicker({ latitude, longitude, onChange }) {
  const [pinPos, setPinPos] = useState({ left: 52, top: 48 });
  const [statusText, setStatusText] = useState(
    'Titik lokasi pada peta sudah terpasang dan siap dikonfirmasi.'
  );
  const [isLocating, setIsLocating] = useState(false);

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(20, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    setPinPos({ left: Number(xPct.toFixed(1)), top: Number(yPct.toFixed(1)) });

    const lat = Number((-7.005 - (yPct / 100) * 0.025).toFixed(7));
    const lng = Number((112.248 + (xPct / 100) * 0.032).toFixed(7));
    onChange({ latitude: lat, longitude: lng });
    setStatusText('Pin pengantaran telah disesuaikan secara manual pada peta.');
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      onChange(DEFAULT_COORDS);
      setStatusText(
        'Browser tidak mendukung GPS. Menggunakan titik pusat Kecamatan Sekaran.'
      );
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(7));
        const lng = Number(pos.coords.longitude.toFixed(7));
        onChange({ latitude: lat, longitude: lng });
        setPinPos({ left: 50, top: 50 });
        setStatusText('Lokasi GPS perangkat berhasil terdeteksi.');
        setIsLocating(false);
      },
      () => {
        onChange(DEFAULT_COORDS);
        setPinPos({ left: 52, top: 48 });
        setStatusText(
          'Menggunakan titik pusat Kecamatan Sekaran. Anda dapat mengklik peta untuk menyesuaikan.'
        );
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-title text-title-md text-primary">
            Pratinjau Peta &amp; Pin Pengantaran
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Klik pada peta untuk menyesuaikan titik antar atau gunakan GPS perangkat Anda.
          </span>
        </div>

        <button
          type="button"
          onClick={handleUseGps}
          disabled={isLocating}
          className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-md py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            my_location
          </span>
          <span>{isLocating ? 'Mendeteksi...' : 'Gunakan Lokasi Saya'}</span>
        </button>
      </div>

      <div
        role="region"
        aria-label="Peta interaktif Kecamatan Sekaran untuk konfirmasi titik pengantaran"
        onClick={handleMapClick}
        className="relative w-full h-64 rounded-md border border-outline-variant bg-surface-container-low overflow-hidden cursor-crosshair select-none"
      >
        <svg viewBox="0 0 800 320" className="w-full h-full block" aria-hidden="true">
          <rect width="800" height="320" fill="#FAEFE1" />
          <path
            d="M0 80 H800 M0 160 H800 M0 240 H800 M160 0 V320 M320 0 V320 M480 0 V320 M640 0 V320"
            stroke="#ECE1D3"
            strokeWidth="2"
          />
          <path d="M0 175 Q 260 155 460 165 T 800 140" stroke="#CFC5B8" strokeWidth="10" fill="none" />
          <path d="M390 0 L410 320" stroke="#CFC5B8" strokeWidth="8" fill="none" />
          <path d="M180 40 L260 280" stroke="#ECE1D3" strokeWidth="5" fill="none" />
          <text x="430" y="148" fill="#655D53" fontFamily="Lato, sans-serif" fontSize="13" fontWeight="700">
            Kecamatan Sekaran
          </text>
          <text x="195" y="198" fill="#7E766B" fontFamily="Lato, sans-serif" fontSize="11">
            Jl. Raya Sekaran
          </text>
          <text x="425" y="255" fill="#7E766B" fontFamily="Lato, sans-serif" fontSize="11">
            Area Kab. Lamongan
          </text>
        </svg>

        <div
          style={{ left: `${pinPos.left}%`, top: `${pinPos.top}%`, transform: 'translate(-50%, -100%)' }}
          className="absolute z-10 flex flex-col items-center pointer-events-none transition-all duration-state-change ease-state-change"
        >
          <span className="bg-primary text-on-primary font-label text-label-sm px-2.5 py-1 rounded-full mb-1 whitespace-nowrap">
            Titik Antar
          </span>
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-caramel-orange text-on-caramel-orange border-2 border-surface-container">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              location_on
            </span>
          </span>
        </div>

        <div className="absolute bottom-3 left-3 bg-surface-container border border-outline-variant rounded px-3 py-1.5 flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-md text-success" aria-hidden="true">
            gps_fixed
          </span>
          <span className="font-mono text-mono-sm text-primary tabular-nums">
            {Number(latitude).toFixed(4)}, {Number(longitude).toFixed(4)} (Sekaran)
          </span>
        </div>
      </div>

      <p className="font-body text-body-sm text-on-surface-variant">{statusText}</p>
    </div>
  );
}
