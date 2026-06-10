// ─────────────────────────────────────────────
//  LS Beach Lab — Configuración Central
//  Edita aquí para actualizar toda la web
// ─────────────────────────────────────────────

export const SITE = {
  name: 'LS Beach Lab',
  coach: 'Leobardo Sanabria',
  tagline: 'Entrenamiento premium de vóley playa en Lima, Perú',
  location: 'Lima, Perú',
  phone: '+51929418895',
  whatsapp: '51929418895',
  year: '2025',
};

export const STATS = [
  { num: '9',    label: 'Años Selección Nacional' },
  { num: '1:30', label: 'Hrs por Sesión' },
  { num: '4',    label: 'Atletas Máx. por Sesión' },
];

export const ACHIEVEMENTS = [
  {
    icon: '🇵🇪',
    title: '9 Años con la Selección Nacional del Perú',
    desc: 'Entrenador principal del equipo nacional de vóley playa',
  },
  {
    icon: '🌎',
    title: 'FIVB U21 World Championships',
    desc: 'Llevé a mis atletas a competir en el Campeonato Mundial Sub-21 en Puebla, México',
  },
  {
    icon: '🥇',
    title: 'Juegos Bolivarianos & Circuito Sudamericano',
    desc: 'Atletas medallistas y clasificados al circuito continental',
  },
  {
    icon: '🎯',
    title: 'Máximo 4 atletas por sesión',
    desc: 'Cada sesión es personalizada, no masiva. Tu progreso es mi prioridad.',
  },
];

export const SESSION_FEATURES = [
  {
    icon: '🎥',
    title: 'Video por Atleta',
    desc: 'Grabación individual de tus movimientos para análisis y correcciones precisas.',
  },
  {
    icon: '❤️‍🔥',
    title: 'Monitoreo Cardíaco en Tiempo Real',
    desc: 'Control de intensidad durante toda la sesión para optimizar tu rendimiento.',
  },
  {
    icon: '🏋️',
    title: 'Plan de Fuerza',
    desc: 'Programa de fuerza específico para vóley playa, si el atleta lo desea.',
  },
  {
    icon: '🏃',
    title: 'Plan Físico Personalizado',
    desc: 'Preparación física adaptada a tu posición, nivel y objetivos competitivos.',
  },
];

export const PLANS = [
  {
    tier: '1 Atleta',
    name: 'INDIVIDUAL',
    icon: '👤',
    featured: false,
    tagline: 'Atención 100% exclusiva. Todo el tiempo, toda la corrección, solo para ti.',
    priceFrom: false,
    price: '100',
    unit: 'por sesión',
    note: 'Paquetes disponibles con descuento',
    waMsg: 'Hola Leo, quiero información sobre el entrenamiento INDIVIDUAL',
    cta: 'Consultar por WhatsApp',
    ctaStyle: 'outline',
    features: [
      'Sesión 1:30 hrs exclusiva',
      'Video de correcciones personal',
      'Monitoreo cardíaco en tiempo real',
      'Plan de fuerza (opcional)',
      'Plan físico personalizado (opcional)',
      'Seguimiento por WhatsApp',
    ],
  },
  {
    tier: '2 Atletas',
    name: 'DÚO',
    icon: '👥',
    featured: true,
    badge: 'Más Popular',
    tagline: 'Ideal para duplas que compiten juntas o amigos que quieren progresar al mismo ritmo.',
    priceFrom: false,
    price: '80',
    unit: 'por atleta/sesión',
    note: 'S/160 total por sesión · Ahorra S/20 por atleta',
    waMsg: 'Hola Leo, quiero información sobre el entrenamiento DÚO (2 atletas)',
    cta: 'Empezar en Dúo',
    ctaStyle: 'filled',
    features: [
      'Sesión 1:30 hrs para 2 atletas',
      'Video individual por atleta',
      'Monitoreo cardíaco a ambos',
      'Plan de fuerza por atleta (opcional)',
      'Plan físico personalizado (opcional)',
      'Trabajo de conexión como dupla',
      'Seguimiento por WhatsApp',
    ],
  },
  {
    tier: '3 – 4 Atletas',
    name: 'GRUPO',
    icon: '👥',
    featured: false,
    tagline: 'Máximo 4 atletas. La mayor relación calidad-precio sin perder la atención individual.',
    priceFrom: true,
    price: '60',
    unit: 'por atleta/sesión',
    note: '3 atletas: S/70 c/u · 4 atletas: S/60 c/u',
    waMsg: 'Hola Leo, quiero información sobre el entrenamiento GRUPO (3-4 atletas)',
    cta: 'Consultar por WhatsApp',
    ctaStyle: 'outline',
    features: [
      'Sesión 2:00 hrs · máx. 4 atletas',
      'Video individual por atleta',
      'Monitoreo cardíaco individual',
      'Plan de fuerza por atleta (opcional)',
      'Plan físico personalizado (opcional)',
      'Dinámica de equipo y situaciones reales',
      'Seguimiento por WhatsApp',
      'Juego real basado en lo practicado'
    ],
  },
];

export const PACKAGES = [
  { label: 'Paquete 4',  desc: '4 sesiones · 5% off' },
  { label: 'Paquete 8',  desc: '8 sesiones · 10% off' },
  { label: 'Paquete 12', desc: '12 sesiones · 15% off' },
];

export const GALLERY = [
  { src: '/images/gallery-fivb.jpg',     label: '🌎 FIVB U21 World Championships · México', big: true },
  { src: '/images/medalla.jpg', label: '🥇 Circuito Sudamericano CSV' },
  { src: '/images/china.jpg', label: '🏖️ FIVB  U19 Nanjin CHINA' },
  { src: '/images/australia.jpg',    label: '🏆 Mundial adulto AUSTRALIA 2025' },
  { src: '/images/tailandia.jpg',   label: '📋 FIVB U21 TAILANDIA' },
];

export const LOGROS = [
  { icon: '🇵🇪', num: '9',    txt: 'Años como entrenador de la Selección Nacional del Perú' },
  { icon: '🌎',   num: 'FIVB', txt: 'Atletas en el Campeonato Mundiales como · Puebla, México, Australia, China y Tailandia' },
  { icon: '🥇',   num: '3',    txt: 'Juegos Bolivarianos con atletas medallistas, Odesur, 2 Panamericanos' },
  { icon: '🎯',   num: '100%', txt: 'Personalizado · máx. 4 atletas por sesión' },
];

export const STEPS = [
  { num: '1', title: 'Escríbeme por WhatsApp', desc: 'Cuéntame tu nivel, tus objetivos y si entrenas solo o con compañeros.' },
  { num: '2', title: 'Sesión de Diagnóstico',  desc: 'Primera sesión para evaluar tu nivel técnico, físico y mental.' },
  { num: '3', title: 'Tu Plan Personalizado',  desc: 'Diseño tu programa según el diagnóstico y tus metas.' },
  { num: '4', title: 'Empezamos',              desc: 'Entrenamos, medimos y ajustamos hasta llegar a donde quieres.' },
];

export function waLink(msg = 'Hola Leo, quiero información sobre LS Beach Lab') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}
