export type ViewKey = 'inicio' | 'horarios' | 'contactanos';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

/** Assets locales en /public/images (logo y foto oficiales del local). */
export const IMAGES = {
  background: '/images/background.png',
  logo: '/images/logo.png',
  storefront: '/images/storefront.png',
  map: '/images/storefront.png',
} as const;

export const CONTACT_INFO = {
  brandName: 'Lavaseco Lavamatic',
  legalName: 'Lavaseco Lavamatic Ltda.',
  branchLabel: 'Sucursal Santiago Centro',
  addressShort: 'San Martín 91, Santiago',
  addressFull: 'San Martín 91, Santiago Centro, Chile',
  email: 'lavasecolavamatic@gmail.com',
  phoneDisplay: '+56 2 2696 9284',
  phoneHref: 'tel:+56226969284',
  mapsUrl: 'https://maps.app.goo.gl/Pbk1gHx32xcbuYT49',
  facebookUrl: 'https://www.facebook.com/LavasecolavaMatic/',
  hoursBanner:
    'Horario de atención: lunes a viernes de 9:00 a 19:00 hrs y sábados de 10:00 a 14:00 hrs.',
  hoursWeekdays: 'Lunes a viernes: 9:00 a 19:00 hrs',
  hoursSaturday: 'Sábados: 10:00 a 14:00 hrs',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'lavaseco',
    icon: 'dry_cleaning',
    title: 'Lavaseco (limpieza en seco)',
    description:
      'Tratamiento especializado para prendas delicadas, trajes, abrigos y ropa que no se puede lavar con agua.',
  },
  {
    id: 'lavado-planchado',
    icon: 'iron',
    title: 'Lavado y planchado tradicional',
    description:
      'Limpieza y planchado de ropa de uso diario y prendas de vestir en general.',
  },
  {
    id: 'textiles-hogar',
    icon: 'bed',
    title: 'Textiles del hogar',
    description:
      'Lavado de ropa de cama (como cobertores, frazadas y plumones) y cortinajes.',
  },
  {
    id: 'prendas-cuero',
    icon: 'checkroom',
    title: 'Prendas de cuero',
    description: 'Limpieza y cuidado especial para chaquetas y artículos de cuero.',
  },
  {
    id: 'composturas',
    icon: 'content_cut',
    title: 'Composturas y arreglos de costura',
    description: 'Ajustes en las prendas, tales como bastas y cambios de cierre.',
  },
];
