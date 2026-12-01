/* Ilustraciones vectoriales de la presentación (todas originales). */
import type { IslandIcon, StationKind } from './content';

export const ARC_PATH = 'M745 76 A490 490 0 1 1 255 76';

export const logo = () => '<span class="logo" aria-label="Tec360"><span class="tec">TEC</span><span class="n">360</span></span>';

/** Anillo de marca: círculo fino interior + arco cian abierto arriba. */
export function ring(extraClass = ''): string {
  return `
  <div class="ring ${extraClass}">
    <svg class="ring-glow" viewBox="0 0 1000 1000" aria-hidden="true" style="filter:blur(14px)">
      <path d="${ARC_PATH}" fill="none" stroke="#56B4E3" stroke-width="34" stroke-linecap="round"/>
    </svg>
    <svg class="ring-svg" viewBox="0 0 1000 1000" aria-hidden="true">
      <circle cx="500" cy="500" r="430" fill="none" stroke="#2C4A57" stroke-width="3"/>
      <path d="${ARC_PATH}" fill="none" stroke="#56B4E3" stroke-width="16" stroke-linecap="round"/>
    </svg>
    ${logo()}
  </div>`;
}

const ICONS: Record<IslandIcon, string> = {
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  panels: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  infinity: '<path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"/>',
  play: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/><path d="M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z"/>',
  grid: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
};

export const icon = (name: IslandIcon) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/* ---------- Avatares (SVG plano, estilo videojuego) ---------- */

export const heroine = (label: string) => `
<svg viewBox="0 0 240 260" role="img" aria-label="${label}">
  <path d="M64 118 Q60 36 120 32 Q182 36 176 118 L182 196 Q164 210 148 196 L92 196 Q76 210 58 196 Z" fill="#1b1d2a"/>
  <path d="M28 260 Q34 196 92 182 L120 200 L148 182 Q206 196 212 260 Z" fill="#56B4E3"/>
  <path d="M100 184 L120 214 L140 184 L132 180 L120 196 L108 180 Z" fill="#2f8fc0"/>
  <path d="M106 150 h28 v38 q-14 10 -28 0 Z" fill="#d9a07c"/>
  <ellipse cx="120" cy="112" rx="42" ry="50" fill="#e9b892"/>
  <ellipse cx="79" cy="118" rx="7" ry="11" fill="#e0aa84"/>
  <ellipse cx="161" cy="118" rx="7" ry="11" fill="#e0aa84"/>
  <path d="M76 112 Q78 52 124 54 Q166 58 166 112 Q160 82 136 76 Q126 92 96 94 Q84 98 76 112 Z" fill="#1b1d2a"/>
  <path d="M96 110 q8 -6 16 0" stroke="#1b1d2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M128 110 q8 -6 16 0" stroke="#1b1d2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="104" cy="121" rx="5" ry="6.5" fill="#1b1d2a"/>
  <ellipse cx="136" cy="121" rx="5" ry="6.5" fill="#1b1d2a"/>
  <circle cx="106" cy="119" r="1.8" fill="#fff"/>
  <circle cx="138" cy="119" r="1.8" fill="#fff"/>
  <ellipse cx="94" cy="136" rx="7" ry="4" fill="#f09a8a" opacity=".45"/>
  <ellipse cx="146" cy="136" rx="7" ry="4" fill="#f09a8a" opacity=".45"/>
  <path d="M110 142 q10 8 20 0" stroke="#a8524a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</svg>`;

export const mentor = (label: string) => `
<svg viewBox="0 0 240 260" role="img" aria-label="${label}">
  <path d="M22 260 Q28 192 92 178 L120 206 L148 178 Q212 192 218 260 Z" fill="#1d2838"/>
  <path d="M92 178 L120 206 L104 232 L84 190 Z" fill="#141d2a"/>
  <path d="M148 178 L120 206 L136 232 L156 190 Z" fill="#141d2a"/>
  <path d="M98 178 L120 210 L142 178 Z" fill="#f4f7f9"/>
  <path d="M113 186 h14 l-3 8 h-8 Z" fill="#3f9ed0"/>
  <path d="M116 193 h8 l6 46 l-10 12 l-10 -12 Z" fill="#56B4E3"/>
  <path d="M106 148 h28 v34 q-14 10 -28 0 Z" fill="#cf9a78"/>
  <ellipse cx="120" cy="110" rx="41" ry="49" fill="#e0ad8a"/>
  <ellipse cx="79" cy="116" rx="7" ry="11" fill="#d6a281"/>
  <ellipse cx="161" cy="116" rx="7" ry="11" fill="#d6a281"/>
  <path d="M78 104 Q76 56 120 54 Q164 56 162 104 Q156 78 142 74 Q120 68 98 74 Q84 80 78 104 Z" fill="#c9ced4"/>
  <path d="M78 104 Q74 116 78 126 L84 124 Q82 112 84 102 Z" fill="#c9ced4"/>
  <path d="M162 104 Q166 116 162 126 L156 124 Q158 112 156 102 Z" fill="#c9ced4"/>
  <path d="M96 100 q9 -5 18 0" stroke="#a9afb6" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M126 100 q9 -5 18 0" stroke="#a9afb6" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="92" y="106" width="26" height="20" rx="7" fill="rgba(169,221,245,.18)" stroke="#2a2f36" stroke-width="3"/>
  <rect x="122" y="106" width="26" height="20" rx="7" fill="rgba(169,221,245,.18)" stroke="#2a2f36" stroke-width="3"/>
  <path d="M118 114 h4" stroke="#2a2f36" stroke-width="3"/>
  <circle cx="105" cy="116" r="3.6" fill="#2a2f36"/>
  <circle cx="135" cy="116" r="3.6" fill="#2a2f36"/>
  <path d="M120 120 q-4 12 2 16" stroke="#b8846a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M108 142 q12 7 24 0" stroke="#8c4f45" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M96 136 q-4 6 -2 12" stroke="#c99378" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M144 136 q4 6 2 12" stroke="#c99378" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

/* ---------- Estaciones del Playground ---------- */

function kiosk(glyph: string): string {
  return `<svg viewBox="0 0 200 320" width="200" height="320" aria-hidden="true">
    <defs>
      <linearGradient id="kScreen" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#3fa7e8"/><stop offset=".5" stop-color="#1b4fb0"/><stop offset="1" stop-color="#0b1f58"/>
      </linearGradient>
    </defs>
    <path d="M70 262 L130 262 L144 304 L56 304 Z" fill="#0b1638" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>
    <rect x="16" y="10" width="168" height="252" rx="16" fill="#081232" stroke="#8FD8FF" stroke-width="4"/>
    <rect x="30" y="24" width="140" height="224" rx="8" fill="url(#kScreen)"/>
    <path d="M30 24 h140 v70 Q100 60 30 110 Z" fill="#ffffff" opacity=".08"/>
    ${glyph}
  </svg>`;
}

const kioskGlyph: Record<string, string> = {
  bot: '<g stroke="#EEF4F7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><rect x="66" y="118" width="68" height="52" rx="10"/><path d="M100 118 v-16 h-14"/><path d="M86 140 v8"/><path d="M114 140 v8"/></g>',
  cap: '<g stroke="#EEF4F7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><path d="M100 104 L144 124 L100 144 L56 124 Z"/><path d="M74 134 v20 q26 16 52 0 v-20"/><path d="M144 124 v26"/></g>',
  play: '<g opacity=".95"><circle cx="100" cy="136" r="34" fill="none" stroke="#EEF4F7" stroke-width="5"/><path d="M92 120 L118 136 L92 152 Z" fill="#EEF4F7"/></g>',
};

function globe(): string {
  const meridians = [0, 1, 2, 3]
    .map((i) => `<ellipse class="mer" data-i="${i}" cx="110" cy="110" rx="90" ry="90" fill="none" stroke="#bfe9ff" stroke-width="2" stroke-opacity=".75"/>`)
    .join('');
  return `<svg viewBox="0 0 220 300" width="220" height="300" aria-hidden="true">
    <defs>
      <radialGradient id="gFill" cx=".42" cy=".38" r=".7">
        <stop offset="0" stop-color="#d9f3ff"/><stop offset=".35" stop-color="#56B4E3"/><stop offset="1" stop-color="#0d2a6e"/>
      </radialGradient>
    </defs>
    <path d="M90 196 L130 196 L140 290 L80 290 Z" fill="#0b1638" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>
    <circle cx="110" cy="110" r="92" fill="url(#gFill)" opacity=".9"/>
    <ellipse cx="110" cy="110" rx="90" ry="26" fill="none" stroke="#bfe9ff" stroke-width="2" stroke-opacity=".6"/>
    <ellipse cx="110" cy="70" rx="72" ry="16" fill="none" stroke="#bfe9ff" stroke-width="1.6" stroke-opacity=".45"/>
    <ellipse cx="110" cy="150" rx="72" ry="16" fill="none" stroke="#bfe9ff" stroke-width="1.6" stroke-opacity=".45"/>
    ${meridians}
    <circle cx="110" cy="110" r="92" fill="none" stroke="#EEF4F7" stroke-width="3" stroke-opacity=".9"/>
  </svg>`;
}

function mirror(): string {
  return `<svg viewBox="0 0 170 340" width="170" height="340" aria-hidden="true">
    <defs>
      <linearGradient id="mGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9fd6f5"/><stop offset=".45" stop-color="#2b5ab4"/><stop offset="1" stop-color="#0d1f55"/>
      </linearGradient>
      <clipPath id="mClip"><rect x="14" y="10" width="142" height="300" rx="70"/></clipPath>
    </defs>
    <rect x="14" y="10" width="142" height="300" rx="70" fill="url(#mGlass)" stroke="#8FD8FF" stroke-width="4"/>
    <g clip-path="url(#mClip)">
      <g fill="#0a1534" opacity=".55"><circle cx="85" cy="150" r="20"/><path d="M58 300 q2 -112 27 -118 q25 6 27 118 Z"/></g>
      <rect class="mirror-sheen" x="-40" y="-40" width="40" height="420" fill="#ffffff" opacity=".28" transform="rotate(18 85 160)"/>
    </g>
    <rect x="58" y="310" width="54" height="22" rx="6" fill="#0b1638" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>
  </svg>`;
}

function infinityTunnel(): string {
  const rects = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const inset = 14 + i * 14;
      return `<rect class="tun-r" x="${inset}" y="${inset * 0.9 + 10}" width="${240 - inset * 2}" height="${250 - inset * 1.8}" rx="${10 - i}" fill="none" stroke="#8FD8FF" stroke-width="3" opacity=".25"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">
    <defs>
      <linearGradient id="tScreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#132c6e"/><stop offset="1" stop-color="#050a1c"/>
      </linearGradient>
    </defs>
    <path d="M4 14 Q120 -6 236 14 L236 262 Q120 242 4 262 Z" fill="url(#tScreen)" stroke="#8FD8FF" stroke-width="4"/>
    ${rects}
    <rect x="96" y="262" width="48" height="30" fill="#0b1638" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>
  </svg>`;
}

function digitalFloor(): string {
  let lines = '';
  for (let x = 10; x <= 250; x += 24) lines += `<path d="M${x} 0 V140"/>`;
  for (let y = 6; y <= 140; y += 16) lines += `<path d="M0 ${y} H260"/>`;
  return `<svg viewBox="0 0 260 180" width="260" height="180" aria-hidden="true">
    <defs>
      <clipPath id="fClip"><ellipse cx="130" cy="96" rx="124" ry="54"/></clipPath>
      <radialGradient id="fGlow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#56B4E3" stop-opacity=".75"/><stop offset="1" stop-color="#13295F" stop-opacity=".2"/>
      </radialGradient>
    </defs>
    <ellipse cx="130" cy="110" rx="128" ry="56" fill="#07102b"/>
    <ellipse cx="130" cy="96" rx="124" ry="54" fill="url(#fGlow)"/>
    <g clip-path="url(#fClip)" stroke="#bfe9ff" stroke-width="1.6" stroke-opacity=".7" fill="none" transform="translate(0 26) skewX(-8)">${lines}</g>
    <ellipse cx="130" cy="96" rx="124" ry="54" fill="none" stroke="#8FD8FF" stroke-width="4"/>
  </svg>`;
}

export const STATION_SIZE: Record<StationKind, { w: number; h: number; top: number }> = {
  kiosk: { w: 200, h: 320, top: 522 },
  globe: { w: 220, h: 300, top: 548 },
  mirror: { w: 170, h: 340, top: 508 },
  tunnel: { w: 240, h: 300, top: 548 },
  floor: { w: 260, h: 180, top: 690 },
};

export function station(kind: StationKind, iconName: IslandIcon): string {
  switch (kind) {
    case 'kiosk': return kiosk(kioskGlyph[iconName] ?? '');
    case 'globe': return globe();
    case 'mirror': return mirror();
    case 'tunnel': return infinityTunnel();
    case 'floor': return digitalFloor();
  }
}

/** Silueta de visitante de pie, con contorno de luz. */
export function visitor(h: number, variant: number): string {
  const body = variant % 2 === 0
    ? 'M14 40 q16 -8 32 0 l6 62 l-8 2 l-2 70 h-9 l-3 -62 l-3 62 h-9 l-2 -70 l-8 -2 Z'
    : 'M15 40 q15 -7 30 0 l4 50 l-6 2 l-1 82 h-9 l-3 -66 l-3 66 h-9 l-1 -82 l-6 -2 Z';
  return `<svg viewBox="0 0 60 180" width="${(h / 180) * 60}" height="${h}" aria-hidden="true">
    <g fill="#040817" stroke="#8FD8FF" stroke-opacity=".45" stroke-width="1.6"><circle cx="30" cy="20" r="${variant % 2 === 0 ? 14 : 13}"/><path d="${body}"/></g>
  </svg>`;
}
