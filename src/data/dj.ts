/**
 * DJ Ñanky — contenido elevado para landing tipo Rizzet.
 * Paths de media respetan `base` de Astro (GitHub Pages).
 */
const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;

export const dj = {
  brand: 'DJ ÑANKY',
  tagline: 'DJ · Sonido · eventos en general',
  heroEyebrow: 'Fiestas · Cumpleaños · Eventos en vivo',
  heroTitle: 'DJ Ñanky',
  heroLead:
    'amplificación e iluminación profesional, pantalla led, máquina de humo, data shows, chispas frías cañón de espuma, cámara 360, robot led, carpas para matrimonios, banquetería, fotógrafos, animadores, djs en vivo, show infantiles, bandas rancheras, tropicales, conjuntos folclóricos y solistas en vivo, juegos inflables, o lo que usted necesita para el desarrollo de su evento de la mejor manera',
  ctaPrimary: 'Cotiza tu evento',
  ctaSecondary: 'observe cómo funciona',
  aboutLabel: 'Un gusto',
  aboutName: 'Ñanky',
  aboutBio: [
    'Llevo años haciendo que la gente baile en fiestas, celebraciones y eventos al aire libre. No vendo una playlist genérica: leo la pista y subo o bajo según lo que pida el momento.',
    'Llego con equipo de sonido e iluminación listo para montar. Tú me cuentas el vibe; yo me encargo de que suene limpio, se vea pro y la gente se quede hasta el final.',
  ],
  stats: [
    { value: '10+', label: 'años en eventos' },
    { value: '100%', label: 'noche completa' },
    { value: '360°', label: 'sonido + luces' },
  ],
  gearLabel: 'Lo que llevo',
  gearTitle: 'mi equipo básico en promoción',
  gear: [
    {
      name: 'Dj y animador en vivo',
      description:
        'con mezclas claras Y precisas con una habilidad extraordinaria En pasar de un estilo a otro estilo musical y una animación Al rojo vivo, capaz de motivar hasta el más aburrido de la fiesta',
    },
    {
      name: 'amplificación profesional',
      description:
        'sonido claro y envolvente con sub bajos incluidos capacidad para 300 personas sin problema,',
    },
    {
      name: 'Truss e iluminación',
      description:
        'cabezas móviles, luces de Gran potencia focos led que iluminan todo el entorno y pista de baile de la fiesta con humo y rayos lacer',
    },
  ],
  galleryLabel: 'En vivo',
  galleryTitle: 'Así se ve una fiesta',
  galleryLead:
    'diferentes servicios para diferentes estilos de eventos y fiestas en general',
  gallery: [
    {
      title: 'eventos en piscina',
      act: 'sunset',
      src: asset('media/gallery/pool-set.jpg'),
      span: 2,
    },
    {
      title: 'fiesta de espuma',
      act: 'villa',
      src: asset('media/gallery/setup-dusk.jpg'),
      span: 1,
    },
    {
      title: 'eventos de plazas ferias y más',
      act: 'villa',
      src: asset('media/gallery/truss.jpg'),
      span: 1,
    },
    {
      title: 'para trabajar con instituciones en general',
      act: 'afterhours',
      src: asset('media/gallery/night-stage.jpg'),
      span: 1,
    },
    {
      title: 'amplificación para bandas en vivo',
      act: 'afterhours',
      src: asset('media/gallery/live-band.jpg'),
      span: 1,
    },
    {
      title: 'Energía de pista',
      act: 'afterhours',
      src: asset('media/gallery/crowd-energy.jpg'),
      span: 2,
    },
  ],
  videosLabel: 'Reel',
  videosTitle: 'Mira el vibe',
  videosLead: 'Clips reales del montaje y la noche. Sin filtros de Instagram: puro evento.',
  videos: [
    {
      title: 'Live en el evento',
      src: asset('media/video/live-clip.mp4'),
      poster: asset('media/gallery/day-event.jpg'),
    },
    {
      title: 'Promo party',
      src: asset('media/video/promo.mp4'),
      poster: asset('media/gallery/lights.jpg'),
    },
  ],
  zonesLabel: 'Dónde toco',
  zonesTitle: 'Tu espacio, mi setup',
  zonesLead:
    'Me adapto al lugar: jardín, quincho, salón, plaza o pool party. Si cabe la gente, armamos la noche.',
  zones: [
    {
      name: 'Cumpleaños & pool parties',
      description: 'Música para toda la tarde-noche, con energía sin pasarse de agresivo.',
    },
    {
      name: 'Fiestas y celebraciones',
      description: 'Desde el primer brindis hasta el cierre: playlist a medida + lectura de pista.',
    },
    {
      name: 'Eventos al aire libre',
      description: 'Montaje de sonido e iluminación pensado para espacios abiertos.',
    },
    {
      name: 'Escenarios & shows',
      description: 'Apoyo sonoro y luces para presentaciones en vivo y cierres de fiesta.',
    },
  ],
  contactLabel: '¿Hablamos?',
  contactTitle: 'Cuéntame de su evento',
  contactLead:
    'cuál es su nombre Qué tipo de celebración será, en qué fecha va a realizar su evento y en qué lugar',
  email: 'dj09nanky8@gmail.com',
  whatsappLabel: 'Háblame',
  whatsappUrl: 'https://wa.me/56900000000',
  socials: {
    instagram: 'https://www.instagram.com/dj09nanky8',
    mixes: 'https://www.instagram.com/djnankymix',
  },
  tracks: [
    'Warm-up suave',
    'Pista caliente',
    'Clásicos que pegan',
    'Reggaetón select',
    'Cumbia & recall',
    'Cierre full',
  ],
  heroMedia: {
    image: asset('media/hero/booth.jpg'),
    video: asset('media/video/promo.mp4'),
  },
  footerNote: 'DJ Ñanky · Demo para revisión · 2026',
} as const;

export type DjData = typeof dj;
