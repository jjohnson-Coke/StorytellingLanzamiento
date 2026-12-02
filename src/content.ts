/**
 * TODO EL CONTENIDO DE LA PRESENTACIÓN VIVE AQUÍ.
 *
 * Edita los textos sin tocar el diseño. Reglas:
 * - Los fragmentos `{ text, accent: true }` se pintan en cian.
 * - Los corchetes [ ] marcan datos pendientes; se muestran tal cual.
 * - Cada hito de la línea del tiempo lleva un ícono (`icon`); los
 *   disponibles están en src/art.ts (TIMELINE_ICONS).
 */

/** Texto con partes resaltadas en cian. */
export type Rich = string | Array<string | { text: string; accent: true }>;
const c = (text: string) => ({ text, accent: true as const });

export const event = {
  brand: 'TEC360',
  date: '10 de marzo',
  hall: '[Zona del salón]',
};

export const portada = {
  nav: 'Portada',
  eyebrow: 'Lanzamiento de marca',
  lines: ['Bienvenidos', 'al universo', 'TEC360'],
  subtitle: `Experiencias VPAF · ${event.date}`,
};

export const agenda = {
  nav: 'Agenda',
  eyebrow: 'Agenda',
  title: ['Cinco', 'momentos', 'clave'],
  body: 'Entrar, explorar, emocionarse y conectar.',
  /** Pestañas para cambiar entre las dos agendas (la del invitado se muestra primero). */
  tabs: { guest: 'Agenda del invitado', internal: 'Agenda interna' },
  /** Como la recibe el invitado. */
  guest: [
    { time: '5:00 p.m.', activity: 'El Punto de Partida', detail: 'Check-in y túnel del tiempo' },
    { time: '5:15 p.m.', activity: 'El Mundo 360', detail: 'Playground de experiencias y coctel de bienvenida' },
    { time: '6:00 p.m.', activity: 'La Revelación', detail: 'Origen, el reto y TEC360' },
    { time: '6:55 p.m.', activity: 'La Gran Escena', detail: 'Musical en vivo estilo Broadway' },
    { time: '7:00 p.m.', activity: 'El Nuevo Comienzo', detail: 'Networking y regreso al Playground' },
  ],
  /** Como la vemos internamente. */
  items: [
    { time: '5:00 p.m.', activity: 'Apertura de puertas', detail: 'Registro · Túnel' },
    { time: '5:15 p.m.', activity: 'Playground 360', detail: 'Experiencia · Coctel de bienvenida' },
    { time: '6:00 p.m.', activity: 'Ceremonia', detail: 'Bienvenida, introducción y lanzamiento' },
    { time: '6:55 p.m.', activity: 'Espectáculo', detail: 'Musical en vivo estilo Broadway y luces' },
    { time: '7:00 p.m.', activity: 'Cierre', detail: 'Invitación al coctel de networking y regreso al Playground\u00a0de\u00a0experiencias' },
  ],
};

export const tunnel = {
  nav: 'El túnel',
  eyebrow: 'El túnel',
  title: 'Un viaje en el tiempo',
  subtitle: 'De 1943 a hoy: la historia de la Educación Continua',
};

export type TimelineIcon = 'landmark' | 'laptop' | 'smile' | 'live' | 'cube' | 'users';

export interface Milestone {
  year: string;
  text: string;
  /** Ícono del recuadro (se ignora en el hito destacado, que muestra el logo). */
  icon?: TimelineIcon;
  highlight?: boolean;
}

export const lineaTiempo = {
  nav: 'Línea del tiempo',
  eyebrow: 'Línea del tiempo',
  title: 'Así llegamos hasta hoy',
  milestones: [
    { year: '1943', text: 'Nace el Tecnológico de Monterrey.', icon: 'landmark' },
    { year: '1996', text: 'La Universidad Virtual lleva la Educación Continua a México y Latinoamérica.', icon: 'laptop' },
    { year: '2013', text: 'Tecmilenio crea el primer Instituto de Ciencias de la Felicidad en México y suma el bienestar a la Educación Continua.', icon: 'smile' },
    { year: '2020', text: 'Llegan los programas LiVE: Educación Continua a distancia y en vivo.', icon: 'live' },
    { year: '2022', text: 'Educación Continua Digital suma nuevas áreas temáticas y llega al metaverso.', icon: 'cube' },
    { year: '2024', text: 'Más de 158 mil participantes en Educación Continua.', icon: 'users' },
    { year: '2026', text: 'Nace TEC360: aprendizaje para toda la vida.', highlight: true },
  ] as Milestone[],
  footer: 'Fuentes: Tecnológico de Monterrey (CONECTA, Observatorio IFE, Mosaico, boletín 81 aniversario) y Universidad Tecmilenio.',
};

export const bienvenida = {
  nav: 'Bienvenida al Playground',
  eyebrow: 'Bienvenida',
  title: ['Playground', [c('360')]] as Rich[],
  tagline: ['Aquí no se viene a ver.', ['Se viene a ', c('descubrir.')]] as Rich[],
  steps: [
    { n: '01', title: 'Explora', text: 'Recorre las islas de experiencias a tu ritmo.' },
    { n: '02', title: 'Gana', text: 'Cada reto superado suma un sello a tu pasaporte 360.' },
    { n: '03', title: 'Desbloquea', text: 'Con todos los sellos, desbloqueas tu recompensa en la ceremonia.', highlight: true },
  ],
};

export type IslandIcon = 'bot' | 'cap' | 'globe' | 'panels' | 'search' | 'mic' | 'chat';
export type StationKind = 'kiosk' | 'globe' | 'mirror' | 'search' | 'podcast' | 'chat';

export const islas = {
  nav: 'Islas de experiencias',
  eyebrow: 'Islas de experiencias',
  title: 'Playground 360',
  note: 'Implementaremos 3 de estas 7 islas',
  islands: [
    { name: 'Avatares del Futuro', icon: 'bot', station: 'kiosk', x: 150 },
    { name: 'Masterclasses', icon: 'cap', station: 'kiosk', x: 420 },
    { name: 'Esfera 360', icon: 'globe', station: 'globe', x: 690 },
    { name: 'Espejo del Futuro', icon: 'panels', station: 'mirror', x: 960 },
    { name: 'Search Bar', icon: 'search', station: 'search', x: 1230 },
    { name: 'Podcast', icon: 'mic', station: 'podcast', x: 1500 },
    { name: 'Chatbot de atención', icon: 'chat', station: 'chat', x: 1770 },
  ] as Array<{ name: string; icon: IslandIcon; station: StationKind; x: number }>,
};

export interface Attribute { label: string; value: number }
export interface Character {
  id: 'mascota' | 'protagonista' | 'mentor';
  tag: string;
  name: string;
  attributes: Attribute[];
  selected?: boolean;
  /** Texto alternativo de la ilustración. */
  alt: string;
}

export const personajes = {
  nav: 'Tres personajes clave',
  eyebrow: 'Player select · La historia',
  title: 'Tres personajes clave',
  badge: 'P1',
  characters: [
    {
      id: 'mascota',
      tag: 'El compañero · Apoyo',
      name: 'La mascota',
      alt: 'Mascota de TEC360',
      attributes: [
        { label: 'Acompañar', value: 95 },
        { label: 'Soluciones', value: 90 },
        { label: 'Herramientas', value: 92 },
      ],
    },
    {
      id: 'protagonista',
      tag: 'Heroína · P1',
      name: 'La protagonista',
      alt: 'Ilustración de la protagonista',
      selected: true,
      attributes: [
        { label: 'Curiosidad', value: 90 },
        { label: 'Valentía', value: 70 },
        { label: 'Rumbo', value: 35 },
      ],
    },
    {
      id: 'mentor',
      tag: 'El guía · Mentor',
      name: 'Don Eugenio Garza Sada',
      alt: 'Ilustración del guía',
      attributes: [
        { label: 'Visión', value: 100 },
        { label: 'Sabiduría', value: 98 },
        { label: 'Herramientas', value: 95 },
      ],
    },
  ] as Character[],
};

export const momentos = {
  nav: 'Tres momentos clave',
  eyebrow: 'La ceremonia',
  title: 'Tres momentos clave',
  cards: [
    { n: '01', title: 'La plática', text: 'Donde nace la idea de la Educación Continua.', tone: 'default' },
    { n: '02', title: 'El reto', text: 'El inicio del viaje: de la duda al propósito, la dirección y el crecimiento.', tone: 'default' },
    { n: '03', title: 'La revelación', text: 'TEC360, la herramienta que lo resuelve.', tone: 'accent' },
  ] as Array<{ n: string; title: string; text: string; tone: 'default' | 'gray' | 'accent' }>,
};

export const origen = {
  nav: 'Momento 01 · El origen',
  eyebrow: 'Momento 01 · El origen',
  title: 'Una plática que lo cambió todo',
  body: 'Antonio L. Rodríguez y Eugenio Garza Sada conversan sobre una idea sencilla y poderosa: que aprender no termine al graduarse.',
  closing: ['Ahí nace la ', c('Educación Continua.')] as Rich,
  people: [
    { initials: 'ALR', name: 'Antonio L. Rodríguez' },
    { initials: 'EGS', name: 'Eugenio Garza Sada' },
  ],
};

export const problema = {
  nav: 'Momento 02 · El reto',
  eyebrow: 'Momento 02 · El reto',
  title: 'Aquí empieza el viaje',
  /** Cada reto (en gris, tachado) se transforma en su meta (en cian). */
  shifts: [
    { from: 'Desmotivación', to: 'Propósito.' },
    { from: 'Falta de rumbo', to: 'Dirección.' },
    { from: 'Estancamiento', to: 'Crecimiento.' },
  ],
  body: 'Muchas personas sienten que se quedaron atrás y no saben hacia dónde ir. Ahí comienza nuestra historia: la protagonista, junto a su compañero y su guía, emprende el viaje para recuperar el rumbo. Y no viaja sola: la acompaña mucha gente en esta sala.',
};

export const reveal = {
  nav: 'Momento 03 · La revelación',
  eyebrow: 'Momento 03 · La revelación',
  question: '¿Y si existiera una forma de recuperar el rumbo?',
  answer: ['TEC360 es la herramienta que ', c('lo resuelve.')] as Rich,
};

export const networking = {
  nav: 'Networking',
  eyebrow: 'Networking',
  title: ['Conecta.', 'Comparte.', [c('Continúa.')]] as Rich[],
  body: 'El salón se abre para el coctel: encuentra a quienes, como tú, quieren seguir aprendiendo.',
  pills: ['7:00 p.m.', 'Coctel', event.hall],
  hub: '360',
};

export const gracias = {
  nav: '¡Gracias!',
  eyebrow: 'Lanzamiento TEC360',
  title: '¡Gracias!',
  lines: ['Bienvenidos a TEC360.', [c('Esto apenas comienza.')]] as Rich[],
};
