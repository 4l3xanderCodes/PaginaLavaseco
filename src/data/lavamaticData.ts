export type ViewKey = 'inicio' | 'contactanos';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const IMAGES = {
  background:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGQmoj9rBlXwQAeqG6LSi2v4CE05vf_Rc_pQgZHO0ikKma9tuVvdAZTD46aJJ75SrocqNYNZot1ikzS8CvqymzUZ9h4Ys1GQwZDlzHeIQvajBBML4m3mge-RJ3krgo7EbzssOLjaZ1rIMA6d-L3cCecL7sOmgkjduUdstIjC40Bnjxd8rAX2-KHuQFi6empWFTs92hEp0xff9Ll7X_fOy9cZEWSWgi0CYyswKl-62-r3UbxZi-AooW38zw',
  logo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCh9VZ0rBArEZ_XkcQR0RJsrY24qsjOT15ERm5y3LVQ8R7M2yW0FyW8VT0mSriLd-MsBO-KPLZyvrSGpXABkPg5QjA3dt4j-f9I5V5YtNeWH8Qf_NX5iUp53gGYU8El82Kkm719eD2Uv7ML8YtzN0JM0BbzCu3hNvAE4o01esIpSoh-zHMDUcInMlX9-p3KBs5Hqvoh70ri18OY-BAALdUquYj2FFJf9b5k37NjM2bm19L6rW61F1tUv48z',
  storefront:
    'https://lh3.googleusercontent.com/aida/ALJJyrDF1OGTjecD8iPvBNqGKW-eHhjukIN4DpjzdA2Efk2RtSIudHnDYn2u2TqNxl63qgWhbmrVXtigOWIbVlqSVURxyitGZIqNN1ixLcuifDScQP6mepzTUxsFV44BqEf_LtVNtlHNtCn8l5l-UFqMp-JQd0NcLOX8hN2uXiApYnrPOd8vnaMGs5rX4jdaC5I9ze3COvQQ7uCBOZCs071zPfFbln6xvKemQ4OJUqRLBn75_aQ9X--Tww2wi0mk',
  map:
    'https://lh3.googleusercontent.com/aida/ALJJyrDrZZ371AQfn-7uqUrx5eG7HE9uotlG_Zn9I8DB66K8_c0Gp5gx-TAaO98f_pMOKd9MLsY6g7Y6G50MOqiecXovLFMR8yW35bIJ5wUqLbRgbzBJy4K68ZVOdLFLciAq0pUDLDt_fYjw-1XfodhUkvEPWAX-Fvc9X0sqPH8DGgIw0mzB6BEE3jEiO8NGdP3icd2Qohf8VSGXvAiCF5rk1Z1_xQ0uqtrR9TvYJp8MS7oLRjCVhsJLE1B5h7d3FrM',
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
