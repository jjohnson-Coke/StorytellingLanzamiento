/* Ilustraciones vectoriales de la presentación (todas originales). */
import type { IslandIcon, StationKind, TimelineIcon } from './content';

export const ARC_PATH = 'M745 76 A490 490 0 1 1 255 76';

export const logo = () => '<span class="logo" aria-label="TEC360"><span class="tec">TEC</span><span class="n">360</span></span>';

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
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>',
};

/** Íconos de la línea del tiempo. */
export const TIMELINE_ICONS: Record<TimelineIcon, string> = {
  landmark: '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  laptop: '<rect width="18" height="12" x="3" y="4" rx="2"/><path d="M2 20h20"/><path d="M9 8l-2 2 2 2"/><path d="M15 8l2 2-2 2"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  live: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
  cube: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};

export const timelineIcon = (name: TimelineIcon) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TIMELINE_ICONS[name]}</svg>`;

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

/* ---------- Estaciones del Playground ----------
   Paleta de la presentación: tinta #05080B, fondo #0A161D,
   petróleo #12303D / #173641, cian #56B4E3, brillo #8FD8FF. */

const STAND = (x: number, y: number, w: number, h: number) =>
  `<path d="M${x + w * 0.3} ${y} L${x + w * 0.7} ${y} L${x + w} ${y + h} L${x} ${y + h} Z" fill="#0A161D" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>`;

/** Marco de kiosco con pantalla; `inner` se dibuja dentro de la pantalla (30,24)-(170,248). */
function screenKiosk(id: string, inner: string): string {
  return `<svg viewBox="0 0 200 320" width="200" height="320" aria-hidden="true">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#2f7fa8"/><stop offset=".5" stop-color="#173641"/><stop offset="1" stop-color="#0A161D"/>
      </linearGradient>
    </defs>
    ${STAND(56, 262, 88, 42)}
    <rect x="16" y="10" width="168" height="252" rx="16" fill="#05080B" stroke="#8FD8FF" stroke-width="4"/>
    <rect x="30" y="24" width="140" height="224" rx="8" fill="url(#${id})"/>
    <path d="M30 24 h140 v70 Q100 60 30 110 Z" fill="#ffffff" opacity=".06"/>
    ${inner}
  </svg>`;
}

const kioskGlyph: Record<string, string> = {
  bot: '<g stroke="#EEF4F7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><rect x="66" y="118" width="68" height="52" rx="10"/><path d="M100 118 v-16 h-14"/><path d="M86 140 v8"/><path d="M114 140 v8"/></g>',
  cap: '<g stroke="#EEF4F7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><path d="M100 104 L144 124 L100 144 L56 124 Z"/><path d="M74 134 v20 q26 16 52 0 v-20"/><path d="M144 124 v26"/></g>',
};

function globe(): string {
  const meridians = [0, 1, 2, 3]
    .map((i) => `<ellipse class="mer" data-i="${i}" cx="110" cy="110" rx="90" ry="90" fill="none" stroke="#bfe9ff" stroke-width="2" stroke-opacity=".75"/>`)
    .join('');
  return `<svg viewBox="0 0 220 300" width="220" height="300" aria-hidden="true">
    <defs>
      <radialGradient id="gFill" cx=".42" cy=".38" r=".7">
        <stop offset="0" stop-color="#d9f3ff"/><stop offset=".35" stop-color="#56B4E3"/><stop offset="1" stop-color="#12303D"/>
      </radialGradient>
    </defs>
    ${STAND(80, 196, 60, 94)}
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
        <stop offset="0" stop-color="#a9ddf5"/><stop offset=".45" stop-color="#2f7fa8"/><stop offset="1" stop-color="#12303D"/>
      </linearGradient>
      <clipPath id="mClip"><rect x="14" y="10" width="142" height="300" rx="70"/></clipPath>
    </defs>
    <rect x="14" y="10" width="142" height="300" rx="70" fill="url(#mGlass)" stroke="#8FD8FF" stroke-width="4"/>
    <g clip-path="url(#mClip)">
      <g fill="#05080B" opacity=".5"><circle cx="85" cy="150" r="20"/><path d="M58 300 q2 -112 27 -118 q25 6 27 118 Z"/></g>
      <rect class="mirror-sheen" x="-40" y="-40" width="40" height="420" fill="#ffffff" opacity=".28" transform="rotate(18 85 160)"/>
    </g>
    <rect x="58" y="310" width="54" height="22" rx="6" fill="#0A161D" stroke="#8FD8FF" stroke-opacity=".5" stroke-width="2"/>
  </svg>`;
}

/** Search Bar: barra de búsqueda que se escribe sola y resultados. */
function searchBar(): string {
  return screenKiosk('sScreen', `
    <rect x="42" y="64" width="116" height="34" rx="17" fill="#05080B" stroke="#8FD8FF" stroke-width="3"/>
    <circle cx="60" cy="81" r="7" fill="none" stroke="#EEF4F7" stroke-width="3"/>
    <path d="M65 86 l5 5" stroke="#EEF4F7" stroke-width="3" stroke-linecap="round"/>
    <rect class="s-typed" x="76" y="76" width="56" height="10" rx="5" fill="#a9ddf5"/>
    <rect class="s-caret" x="134" y="72" width="3" height="18" rx="1.5" fill="#EEF4F7"/>
    <g class="s-results" fill="#a9ddf5">
      <rect x="42" y="120" width="116" height="12" rx="6" opacity=".85"/>
      <rect x="42" y="144" width="92" height="12" rx="6" opacity=".6"/>
      <rect x="42" y="168" width="104" height="12" rx="6" opacity=".45"/>
      <rect x="42" y="192" width="80" height="12" rx="6" opacity=".3"/>
    </g>`);
}

/** Podcast: micrófono de estudio con ondas de sonido. */
function podcast(): string {
  const waves = [0, 1, 2]
    .map((i) => {
      const r = 46 + i * 20;
      return `<path class="pod-w" d="M${100 - r} 70 a${r} ${r} 0 0 0 0 ${r * 0.0001 + 100}" fill="none" stroke="#8FD8FF" stroke-width="4" stroke-linecap="round" opacity=".25"/>` +
        `<path class="pod-w" d="M${100 + r} 70 a${r} ${r} 0 0 1 0 ${r * 0.0001 + 100}" fill="none" stroke="#8FD8FF" stroke-width="4" stroke-linecap="round" opacity=".25"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 200 320" width="200" height="320" aria-hidden="true">
    <defs>
      <linearGradient id="pMic" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#173641"/><stop offset=".5" stop-color="#56B4E3"/><stop offset="1" stop-color="#173641"/>
      </linearGradient>
    </defs>
    ${waves}
    <rect x="74" y="40" width="52" height="96" rx="26" fill="url(#pMic)" stroke="#8FD8FF" stroke-width="4"/>
    <g stroke="#EEF4F7" stroke-opacity=".55" stroke-width="2"><path d="M80 66 h40"/><path d="M78 82 h44"/><path d="M78 98 h44"/><path d="M80 114 h40"/></g>
    <path d="M60 110 a40 40 0 0 0 80 0" fill="none" stroke="#8FD8FF" stroke-width="4" stroke-linecap="round"/>
    <path d="M100 150 V262" stroke="#8FD8FF" stroke-width="5" stroke-linecap="round"/>
    ${STAND(56, 262, 88, 42)}
  </svg>`;
}

/** Chatbot de atención: conversación con indicador de escritura. */
function chatbot(): string {
  return screenKiosk('cScreen', `
    <g class="c-b1"><rect x="42" y="50" width="92" height="40" rx="14" fill="#56B4E3"/><rect x="54" y="63" width="60" height="6" rx="3" fill="#05232F"/><rect x="54" y="75" width="40" height="6" rx="3" fill="#05232F"/></g>
    <g class="c-b2"><rect x="70" y="104" width="88" height="34" rx="14" fill="#EEF4F7"/><rect x="82" y="118" width="62" height="6" rx="3" fill="#24414D"/></g>
    <g class="c-b3"><rect x="42" y="152" width="70" height="34" rx="14" fill="#56B4E3"/>
      <circle class="c-dot" cx="62" cy="169" r="5" fill="#05232F"/><circle class="c-dot" cx="77" cy="169" r="5" fill="#05232F"/><circle class="c-dot" cx="92" cy="169" r="5" fill="#05232F"/></g>
    <rect x="42" y="206" width="116" height="26" rx="13" fill="#05080B" stroke="#8FD8FF" stroke-opacity=".6" stroke-width="2"/>`);
}

export const STATION_SIZE: Record<StationKind, { w: number; h: number; top: number }> = {
  kiosk: { w: 200, h: 320, top: 522 },
  globe: { w: 220, h: 300, top: 548 },
  mirror: { w: 170, h: 340, top: 508 },
  search: { w: 200, h: 320, top: 522 },
  podcast: { w: 200, h: 320, top: 522 },
  chat: { w: 200, h: 320, top: 522 },
};

export function station(kind: StationKind, iconName: IslandIcon): string {
  switch (kind) {
    case 'kiosk': return screenKiosk(`k-${iconName}`, kioskGlyph[iconName] ?? '');
    case 'globe': return globe();
    case 'mirror': return mirror();
    case 'search': return searchBar();
    case 'podcast': return podcast();
    case 'chat': return chatbot();
  }
}

/** Silueta de visitante de pie, con contorno de luz. */
export function visitor(h: number, variant: number): string {
  const body = variant % 2 === 0
    ? 'M14 40 q16 -8 32 0 l6 62 l-8 2 l-2 70 h-9 l-3 -62 l-3 62 h-9 l-2 -70 l-8 -2 Z'
    : 'M15 40 q15 -7 30 0 l4 50 l-6 2 l-1 82 h-9 l-3 -66 l-3 66 h-9 l-1 -82 l-6 -2 Z';
  return `<svg viewBox="0 0 60 180" width="${(h / 180) * 60}" height="${h}" aria-hidden="true">
    <g fill="#05080B" stroke="#8FD8FF" stroke-opacity=".45" stroke-width="1.6"><circle cx="30" cy="20" r="${variant % 2 === 0 ? 14 : 13}"/><path d="${body}"/></g>
  </svg>`;
}
