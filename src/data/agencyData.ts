import { ServiceCard, CaseStudy, PortfolioItem, ProcessStep, ClientLogo, MetricItem } from '../types';

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'villa-grande',
    name: 'Villa Grande',
    subtitle: 'HOTEL CAMPESTRE',
  },
  {
    id: 'el-tizon-dorado',
    name: 'El Tizón Dorado',
    subtitle: 'ASADOS & PARRILLA',
  },
  {
    id: 'ricos-pandeyucas',
    name: 'Ricos Pandeyucas',
    subtitle: 'PANADERÍA ARTESANAL',
  },
  {
    id: 'la-antioquenita',
    name: 'La Antioqueñita',
    subtitle: 'CAFÉ & RESTAURANTE',
  },
  {
    id: 'celebraciones-del-norte',
    name: 'Celebraciones del Norte',
    subtitle: 'EVENTOS & LOGÍSTICA',
  },
  {
    id: 'dona-rosa',
    name: 'Doña Rosa',
    subtitle: 'RESTAURANTE TRADICIONAL',
  },
];

export const SERVICES: ServiceCard[] = [
  {
    id: 'audiovisual',
    title: 'Producción Audiovisual',
    subtitle: 'Contenido visual de impacto cinemático',
    description: 'Videos promocionales, reels, contenido corporativo y producción profesional.',
    iconName: 'Video',
    features: [
      'Producción de video 4K cinemático',
      'Reels & TikToks de alto engagement',
      'Videos corporativos y de producto',
      'Edición, etalonaje de color y sound design',
    ],
    deliverables: ['Video Master 4K', 'Formatos Verticales 9:16', 'Teasers para RRSS'],
  },
  {
    id: 'branding',
    title: 'Diseño e Identidad Visual',
    subtitle: 'Sistemas de marca memorables',
    description: 'Logotipos, branding, manuales de marca y diseño publicitario.',
    iconName: 'Compass',
    features: [
      'Diseño de logotipos e isotipos',
      'Manual de identidad de marca completo',
      'Paleta cromática y sistema tipográfico',
      'Diseño publicitario impreso y digital',
    ],
    deliverables: ['Manual de Marca PDF', 'Vector Master Assets', 'Plantillas para RRSS'],
  },
  {
    id: 'web',
    title: 'Desarrollo Web y Experiencias',
    subtitle: 'Plataformas digitales que convierten',
    description: 'Sitios web modernos, rápidos y optimizados para convertir visitantes.',
    iconName: 'Code',
    features: [
      'Diseño UI/UX en Figma a medida',
      'Desarrollo web ultra rápido y responsive',
      'Optimización SEO y tasa de conversión',
      'Integración con CRM y pasarelas de pago',
    ],
    deliverables: ['Sitio Web Producción', 'Código Optimizado', 'Panel Administrativo'],
  },
  {
    id: 'social',
    title: 'Gestión de Redes y Estrategia Digital',
    subtitle: 'Posicionamiento y crecimiento real',
    description: 'Planificación, crecimiento digital y posicionamiento.',
    iconName: 'Megaphone',
    features: [
      'Estrategia de contenidos mensual',
      'Gestión integral de Instagram, FB y TikTok',
      'Campañas de Ads y pauta digital',
      'Reportes de rendimiento y analítica',
    ],
    deliverables: ['Calendario Editorial', 'Reporte Mensual de KPIs', 'Pauta Publicitaria'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'caso-1',
    client: 'El Tizón Dorado',
    category: 'Estrategia Digital & Web',
    title: 'Rediseño de Marca y Plataforma Web de Alta Conversión',
    description:
      'Transformamos la presencia digital de El Tizón Dorado con un sitio web gastronómico interactivo, sistema de reservas automatizado y producción audiovisual para sus platillos insignia.',
    metrics: [
      { label: 'Aumento en Ventas', value: '+185%' },
      { label: 'Alcance Orgánico', value: '1.2M+' },
      { label: 'Nuevas Reservas', value: '+320/mes' },
    ],
    mockupType: 'desktop',
  },
  {
    id: 'caso-2',
    client: 'Villa Grande Hotel Campestre',
    category: 'Branding & Experiencia Digital',
    title: 'Identidad de Lujo Campestre y Contenido Audiovisual',
    description:
      'Desarrollamos una identidad visual sofisticada junto con una serie de reels cinemáticos que posicionaron al hotel como el destino preferido para eventos de alto nivel.',
    metrics: [
      { label: 'Tasa de Ocupación', value: '94%' },
      { label: 'Reproducciones Reels', value: '850K+' },
      { label: 'Retorno Pauta Ads', value: '4.8x' },
    ],
    mockupType: 'mobile',
  },
  {
    id: 'caso-3',
    client: 'Ricos Pandeyucas',
    category: 'Gestión de Redes & Contenido',
    title: 'Campaña Viral de Posicionamiento y Branding Gastronómico',
    description:
      'Diseñamos una narrativa fresca en redes sociales conectando con la tradición artesanal, combinada con fotografía de producto de nivel editorial.',
    metrics: [
      { label: 'Crecimiento Followers', value: '+280%' },
      { label: 'Interacción Promedio', value: '12.4%' },
      { label: 'Pedidos Directos', value: '+140%' },
    ],
    mockupType: 'branding',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Campañas Audiovisuales 4K',
    client: 'El Tizón Dorado',
    category: 'audiovisual',
    categoryLabel: 'Producción Audiovisual',
    aspectRatio: 'aspect-16/9',
    description: 'Producción de comerciales y spots promocionales de alta fidelidad visual.',
  },
  {
    id: 'p2',
    title: 'Identidad y Sistema de Marca',
    client: 'Villa Grande',
    category: 'branding',
    categoryLabel: 'Branding & UI',
    aspectRatio: 'aspect-4/3',
    description: 'Manual de marca sofisticado, papelería premium e imagotipo institucional.',
  },
  {
    id: 'p3',
    title: 'Sitio Web Corporativo e-Commerce',
    client: 'Ricos Pandeyucas',
    category: 'web',
    categoryLabel: 'Desarrollo Web',
    aspectRatio: 'aspect-16/9',
    description: 'Experiencia web rápida y fluida para pedidos en línea y catálogo artesanal.',
  },
  {
    id: 'p4',
    title: 'Estrategia y Growth para Redes',
    client: 'La Antioqueñita',
    category: 'social',
    categoryLabel: 'Gestión de Redes',
    aspectRatio: 'aspect-3/4',
    description: 'Contenido mensual estratégico enfocado en comunidad y alta tasa de interacción.',
  },
  {
    id: 'p5',
    title: 'Cubrimiento y Teasers Cinematográficos',
    client: 'Celebraciones del Norte',
    category: 'audiovisual',
    categoryLabel: 'Producción Audiovisual',
    aspectRatio: 'aspect-16/9',
    description: 'Registro audiovisual de eventos corporativos con tomas aéreas y edición ágil.',
  },
  {
    id: 'p6',
    title: 'Diseño de Menú Digital e Impreso',
    client: 'Doña Rosa',
    category: 'branding',
    categoryLabel: 'Diseño Gráfico',
    aspectRatio: 'aspect-4/3',
    description: 'Diagramación editorial de lujo y empaques gastronómicos para llevar.',
  },
  {
    id: 'p7',
    title: 'Rediseño UI/UX Landing Page',
    client: 'El Tizón Dorado',
    category: 'web',
    categoryLabel: 'Desarrollo Web',
    aspectRatio: 'aspect-16/9',
    description: 'Landing page optimizada con carga menor a 1 segundo y reservas dinámicas.',
  },
  {
    id: 'p8',
    title: 'Series de Reels & TikToks Virales',
    client: 'Ricos Pandeyucas',
    category: 'social',
    categoryLabel: 'Estrategia Digital',
    aspectRatio: 'aspect-3/4',
    description: 'Piezas audiovisuales verticales orientadas a alcance orgánico masivo.',
  },
  {
    id: 'p9',
    title: 'Comercial de Temporada TV & Digital',
    client: 'Villa Grande',
    category: 'audiovisual',
    categoryLabel: 'Producción Audiovisual',
    aspectRatio: 'aspect-16/9',
    description: 'Spot publicitario con narrativa emocional y estética cinemática.',
  },
  {
    id: 'p10',
    title: 'Packaging & Etiquetas de Producto',
    client: 'La Antioqueñita',
    category: 'branding',
    categoryLabel: 'Branding',
    aspectRatio: 'aspect-square',
    description: 'Diseño de envases y empaques con acabados especiales y código de marca.',
  },
  {
    id: 'p11',
    title: 'Portal de Eventos y Reservas',
    client: 'Celebraciones del Norte',
    category: 'web',
    categoryLabel: 'Desarrollo Web',
    aspectRatio: 'aspect-16/9',
    description: 'Plataforma web con cotizador automático de salones y calendario de disponibilidad.',
  },
  {
    id: 'p12',
    title: 'Fotografía Gastronómica Editorial',
    client: 'Doña Rosa',
    category: 'social',
    categoryLabel: 'Contenido Digital',
    aspectRatio: 'aspect-4/3',
    description: 'Sesiones fotográficas en estudio con estilismo culinario profesional.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Descubrimiento',
    description: 'Analizamos tu negocio y objetivos.',
    details:
      'Iniciamos con una sesión de inmersión profunda para comprender la esencia de tu marca, tu audiencia objetivo, tu competencia y tus metas comerciales.',
  },
  {
    number: '02',
    title: 'Estrategia',
    description: 'Diseñamos la solución adecuada.',
    details:
      'Estructuramos una hoja de ruta clara definiendo el concepto creativo, la arquitectura visual, los entregables y el plan de ejecución estratégica.',
  },
  {
    number: '03',
    title: 'Producción',
    description: 'Creamos y refinamos cada detalle.',
    details:
      'Desarrollamos las piezas gráficas, audiovisuales o web bajo estrictos estándares de calidad internacional, cuidando la tipografía, el color y la usabilidad.',
  },
  {
    number: '04',
    title: 'Lanzamiento',
    description: 'Implementamos y optimizamos.',
    details:
      'Desplegamos tu proyecto en los canales correspondientes y monitoreamos el impacto inicial para asegurar la máxima conversión y un posicionamiento impecable.',
  },
];

export const METRICS: MetricItem[] = [
  {
    id: 'm1',
    value: '+20',
    label: 'Clientes',
    sublabel: 'Empresas líderes',
  },
  {
    id: 'm2',
    value: '+300',
    label: 'Proyectos',
    sublabel: 'Entregados con éxito',
  },
  {
    id: 'm3',
    value: '+15',
    label: 'Cuentas gestionadas',
    sublabel: 'En redes sociales',
  },
  {
    id: 'm4',
    value: '+2.3M',
    label: 'Visualizaciones',
    sublabel: 'Generadas en orgánico',
  },
];

export const AGENCY_CONTACT = {
  whatsapp: '+57 324 212 3300',
  whatsappRaw: '573242123300',
  email: 'rohlfingconcept@gmail.com',
  location: 'Colombia / Disponible Globalmente',
  socials: {
    instagram: 'https://instagram.com/rohlfingconcept',
    facebook: 'https://facebook.com/rohlfingconcept',
    tiktok: 'https://tiktok.com/@rohlfingconcept',
  },
};
