import { useState } from 'react';
import { Product, ProductArtworkKey } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function BespokeStudioArtwork({
  artwork,
  name,
}: {
  artwork: ProductArtworkKey;
  name: string;
}) {
  return (
    <div
      role="img"
      aria-label={name}
      className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#ECE4D7] to-[#DFD4C2] overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(255,255,255,0.75) 0%, rgba(236,228,215,0) 68%)',
        }}
      />

      {artwork === 'blazer' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_18px_24px_rgba(20,20,19,0.16)]"
          fill="none"
        >
          <defs>
            <linearGradient id="woolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#262523" />
              <stop offset="100%" stopColor="#121211" />
            </linearGradient>
          </defs>
          <path
            d="M95 32 L122 24 L140 52 L158 24 L185 32 L212 66 L196 178 L168 178 L164 96 L152 184 L128 184 L116 96 L112 178 L84 178 L68 66 Z"
            fill="url(#woolGrad)"
          />
          <path
            d="M122 24 L140 88 L158 24"
            stroke="#3C3935"
            strokeWidth="1.5"
          />
          <path
            d="M120 36 L108 72 L134 90 L140 54 Z"
            fill="#1D1C1A"
            stroke="#B5945B"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M160 36 L172 72 L146 90 L140 54 Z"
            fill="#1D1C1A"
            stroke="#B5945B"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="140" cy="110" r="3" fill="#B5945B" />
          <circle cx="140" cy="130" r="3" fill="#B5945B" />
          <line
            x1="96"
            y1="132"
            x2="114"
            y2="132"
            stroke="#B5945B"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <line
            x1="166"
            y1="132"
            x2="184"
            y2="132"
            stroke="#B5945B"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {artwork === 'silk-shirt' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_18px_24px_rgba(20,20,19,0.12)]"
          fill="none"
        >
          <defs>
            <linearGradient id="silkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F6F1E7" />
              <stop offset="100%" stopColor="#E6DCCB" />
            </linearGradient>
          </defs>
          <path
            d="M100 32 L124 22 L140 34 L156 22 L180 32 L214 68 L194 176 L168 176 L166 94 L166 182 L114 182 L114 94 L112 176 L86 176 L66 68 Z"
            fill="url(#silkGrad)"
            stroke="#D6CCB8"
            strokeWidth="1.2"
          />
          <path
            d="M124 22 L140 50 L156 22"
            stroke="#CBBFA9"
            strokeWidth="1.2"
          />
          <line
            x1="140"
            y1="50"
            x2="140"
            y2="180"
            stroke="#D7CEBC"
            strokeWidth="1.4"
          />
          <circle cx="140" cy="70" r="2.2" fill="#B5945B" />
          <circle cx="140" cy="96" r="2.2" fill="#B5945B" />
          <circle cx="140" cy="122" r="2.2" fill="#B5945B" />
          <circle cx="140" cy="148" r="2.2" fill="#B5945B" />
        </svg>
      )}

      {artwork === 'speaker' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_20px_26px_rgba(20,20,19,0.18)]"
          fill="none"
        >
          <defs>
            <linearGradient id="alumGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D7C3A0" />
              <stop offset="35%" stopColor="#F0E2C8" />
              <stop offset="70%" stopColor="#B89B67" />
              <stop offset="100%" stopColor="#8B7145" />
            </linearGradient>
            <linearGradient id="meshGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#262523" />
              <stop offset="100%" stopColor="#141413" />
            </linearGradient>
          </defs>
          <rect
            x="92"
            y="34"
            width="96"
            height="132"
            rx="16"
            fill="url(#meshGrad)"
          />
          <rect
            x="92"
            y="144"
            width="96"
            height="28"
            rx="8"
            fill="url(#alumGrad)"
          />
          <ellipse cx="140" cy="38" rx="48" ry="10" fill="url(#alumGrad)" />
          <circle
            cx="140"
            cy="38"
            r="6"
            fill="#141413"
            stroke="#FAF8F5"
            strokeWidth="0.8"
          />
          <line
            x1="106"
            y1="60"
            x2="106"
            y2="132"
            stroke="#FAF8F5"
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
          <line
            x1="120"
            y1="56"
            x2="120"
            y2="132"
            stroke="#FAF8F5"
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
          <line
            x1="160"
            y1="56"
            x2="160"
            y2="132"
            stroke="#FAF8F5"
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
          <line
            x1="174"
            y1="60"
            x2="174"
            y2="132"
            stroke="#FAF8F5"
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {artwork === 'earphones' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_18px_24px_rgba(20,20,19,0.16)]"
          fill="none"
        >
          <defs>
            <linearGradient id="tiGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDD7CD" />
              <stop offset="50%" stopColor="#B8B0A4" />
              <stop offset="100%" stopColor="#7C756B" />
            </linearGradient>
          </defs>
          <rect
            x="84"
            y="54"
            width="112"
            height="112"
            rx="34"
            fill="url(#tiGrad)"
          />
          <rect
            x="92"
            y="62"
            width="96"
            height="96"
            rx="28"
            fill="#191817"
          />
          <line
            x1="84"
            y1="94"
            x2="196"
            y2="94"
            stroke="#B5945B"
            strokeWidth="1.5"
          />
          <circle cx="118" cy="108" r="14" fill="#2B2927" stroke="#B5945B" strokeWidth="1.2" />
          <circle cx="162" cy="108" r="14" fill="#2B2927" stroke="#B5945B" strokeWidth="1.2" />
          <rect x="113" y="114" width="10" height="22" rx="5" fill="#B5945B" />
          <rect x="157" y="114" width="10" height="22" rx="5" fill="#B5945B" />
        </svg>
      )}

      {artwork === 'sunglasses' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_16px_22px_rgba(20,20,19,0.18)]"
          fill="none"
        >
          <defs>
            <linearGradient id="lensGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B3126" />
              <stop offset="100%" stopColor="#141210" />
            </linearGradient>
          </defs>
          <path
            d="M44 92 Q46 78 68 78 L112 78 Q126 78 128 96 L128 114 Q124 138 88 138 Q50 138 44 112 Z"
            fill="url(#lensGrad)"
            stroke="#593C22"
            strokeWidth="5"
          />
          <path
            d="M152 96 Q154 78 168 78 L212 78 Q234 78 236 92 L236 112 Q230 138 192 138 Q156 138 152 114 Z"
            fill="url(#lensGrad)"
            stroke="#593C22"
            strokeWidth="5"
          />
          <path
            d="M126 90 Q140 82 154 90"
            stroke="#B5945B"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line x1="42" y1="88" x2="26" y2="86" stroke="#B5945B" strokeWidth="3.5" />
          <line x1="238" y1="88" x2="254" y2="86" stroke="#B5945B" strokeWidth="3.5" />
          <path
            d="M64 88 L82 126"
            stroke="#FAF8F5"
            strokeOpacity="0.22"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M172 88 L190 126"
            stroke="#FAF8F5"
            strokeOpacity="0.22"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {artwork === 'kettle' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_18px_24px_rgba(20,20,19,0.16)]"
          fill="none"
        >
          <defs>
            <linearGradient id="brassKettle" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9A7C46" />
              <stop offset="40%" stopColor="#DFC79A" />
              <stop offset="80%" stopColor="#B5945B" />
              <stop offset="100%" stopColor="#7C6133" />
            </linearGradient>
          </defs>
          <path
            d="M94 74 L170 74 L184 166 L80 166 Z"
            fill="url(#brassKettle)"
          />
          <ellipse cx="132" cy="74" rx="38" ry="8" fill="#C9AE79" />
          <ellipse cx="132" cy="64" rx="14" ry="5" fill="#1C1917" />
          <path
            d="M84 148 Q54 146 52 94 Q50 68 38 66"
            stroke="url(#brassKettle)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M170 84 L204 84 L204 144 L180 144"
            stroke="#3C281B"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {artwork === 'lamp' && (
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-[0_18px_24px_rgba(20,20,19,0.14)]"
          fill="none"
        >
          <defs>
            <radialGradient id="lampGlow" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="65%" stopColor="#F2E4C8" />
              <stop offset="100%" stopColor="#D6C29D" />
            </radialGradient>
          </defs>
          <circle cx="140" cy="78" r="46" fill="url(#lampGlow)" />
          <path
            d="M104 114 Q140 124 176 114"
            stroke="#C7B28E"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <rect x="112" y="122" width="56" height="44" rx="3" fill="#B5945B" />
          <rect x="102" y="166" width="76" height="10" rx="2" fill="#8D703E" />
          <circle cx="140" cy="144" r="5" fill="#141413" />
        </svg>
      )}

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#6D665C]">
        <span>LUXORA STUDIO</span>
        <span>EDITION</span>
      </div>
    </div>
  );
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (product.image && !imageError) {
    return (
      <div
        className={`relative w-full h-full bg-[#EFE9DE] overflow-hidden ${className}`}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <BespokeStudioArtwork
        artwork={product.artwork || 'lamp'}
        name={product.name}
      />
    </div>
  );
}
