export interface CeremonyEvent {
  id: string;
  title: string;
  dateLabel: string;
  hijriLabel?: string;
  timeLabel: string;
  venue: string;
  address: string;
  city: string;
  dressCode: string;
  image: string;
  alt: string;
  startIso: string;
  endIso: string;
  mapsUrl: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  wide?: boolean;
  objectPos?: 'top' | 'center';
}

export interface RsvpRecord {
  id: string;
  fullName: string;
  whatsappNumber?: string;
  blessing: string;
  submittedAt: string;
}

export const HOST_EMAIL = 'vsaikrishnainstade@gmail.com';
const rawHostWhatsapp = (
  import.meta.env.VITE_HOST_WHATSAPP_NUMBER || '919908575719'
).replace(/[^\d]/g, '');
export const HOST_WHATSAPP_NUMBER =
  rawHostWhatsapp.length === 10 ? `91${rawHostWhatsapp}` : rawHostWhatsapp;
export const INVITATION_TITLE = 'The Beginning of our forever';

export const COUPLE_DETAILS = {
  groom: {
    name: 'Faheem Khan',
    qualification: 'B.Tech',
    father: 'Mr. Nadeem Khan',
    mother: 'Mrs. Sajida Khan',
  },
  bride: {
    name: 'Ameera Muskan',
    qualification: 'Pharm D',
    father: 'Mr. Amjad',
    mother: 'Mrs. Jasmin',
  },
};

export const QUERY_PHONE_NUMBERS = ['8686417817', '9398562520'] as const;

export const WEDDING_TARGET_DATE = new Date('2027-01-17T16:00:00+05:30').getTime();

export const BG_ARTWORKS = {
  emeraldArch: '/assets/aistudio/image_d1abc02b.png',
  ivoryArch: '/assets/aistudio/image_a74509bc.png',
  sandstoneArch: '/assets/aistudio/image_540fef76.png',
  blushArch: '/assets/aistudio/image_c999fbb7.png',
  coupleWall: '/assets/aistudio/602cc7e2-4dc5-4b6e-aceb-41927690cb0a_65c1ccf8.png',
  ceremoniesWall: '/assets/aistudio/34bd12d0-ccde-4029-bf67-878af0f6512e_14580d64.png',
  roseStem: '/assets/aistudio/1797170301562__1__13bf4126.png',
  comicHeart: '/assets/aistudio/image_ff91f97f.png',
};

export const SPLASH_LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-13_at_6.18.48_PM_554def12.png';

export const IMAGES = {
  heroStage:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9Zs_kvTnb9KwHeNqTwj5xn7hf7dSUTrQli_BwWjK49B_O3m7jZRBcCQh-kwnoSoHKCfu9y_DeTBd8UiEnwp4s5R9zt6qp829lLnh-RJPn2vjsyWIZa546aZ5-8gXELl3Fg8guAil5zJ6y9w03owL5EAjPts2kM_qf0G_aoH7rehKFFKdXRkjGV0304yTJhxHQJVRayQFLK2u-ZY4y8z65mEXQtPi1Sw_g3xQCS39ob44_i3vj48q4Msawvg',
  bridePortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1l8sn5i1Q6D-KKFzXCw8diCY82oXfzBBbADee73YTfH7nliK5HBiHRtN0MQN5JZ84XE5VuZ3KH2wZTLyRGPpFHDkL4vy7jaJsvOvNnAREL-VCFOEOCBm5jy-dT2B-_6a2fG5x8Xo-u6XU0z7zs5jxhQcafzJ3GcN8SnM49jF9OIvFVNMSp7TTZ84hps6DhnZt1H_qbwLQRI7Z6f8mRhlUdg-1jeJ50YVUKtq2xVnkr2C8DncJV52C',
  groomPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtqxsirEQCjec5YyqG1eLrc7VU_tt7LJxC1ix7ickyDrSCfTMreQrjrIv-9nSnJFggk55dxqsbmrzDJ9lOAncXwD11jyX4_P-7pIOtWE9U87u-NoQ4T2wJDdBg6VkxmDA1UYBu6kMtYHnpPtQxq7xKPxtOePfDHsTn-gqopjp1arw0XlCp69eiypuLTx1nm97cgQeywwrrERYdj1WoTBABMxxLullbqyfl3kv4JDZqG-e_eV7ghigO',
  mehendi:
    'https://lh3.googleusercontent.com/aida/ALJJyrCkYo_z-XFw3tVeWw8oBdjHLjZ1emgTCFx4t3DoZslYUArRFvRcLPqArLoeNaFnPfrPFXEOU9GI2WG-CS8zpHQV61ym0lIGWkdBrmISp278d_J35xWU4ycJfEaLtu2NCPuQ57AmuH5dvm6QGoaXF7gE0nFhs56Ym2S4WbDWqNgFAsuIYaeVsyJre76g9P5WSnxMSHhnighE1byzIvWeP3JXO4jo4W8PQbSXt9n2J_B6TqFIZ6Gd',
  nikah:
    'https://lh3.googleusercontent.com/aida/ALJJyrBlHncOTppIsvBnzkfYRAQ3mRSaNNh2_TzN8l-Z_wvxpDC2PDE0iD1JVBLuqrI3o4pjIgStuZJaql-CB_wuicShu430ALu_07b3bSEFcLChcxNKqZl9SLmQax3l115o9CUSitWalzO_mEBgd7wGS4S1ZZev2TTtwKYeC3vpdeNxv8TkKf84zNleLSB4gGHzUk-K0_-Ku78hgfNAtBDdC4ZotMnzAhYjVxipwP_iXp1N4h8YtUg',
  walima:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEbrTEIFJHChrI_GkIEOvn_4eL0vYtuIiir8nXHpJJhY5aV1wF8H45CJcjGgpI_K6LJ1BmZv9fhjbbKp0pSezQse0h-_bAtbrGLdrmG_OznQ6Y2PPSAswWkiTgD4-QMl26Cq0mjUZfzS7nCZSCUJPGdclldHsJwpJ7aODy7APoW98exRnSv0sXXerHVGK6VJGkZWCCVWIlQ5ArxkKGMZedJiJLCPSRV9zXFxh0YOyoMqTdXEGU',
  galleryRings: '/assets/aistudio/image_2fd7095c.png',
  galleryHands: '/assets/aistudio/image_1bf022bf.png',
  galleryAisle: '/assets/aistudio/image_38e7f0a7.png',
  momentPortrait: '/assets/aistudio/image_04790f6c.png',
  momentEngagement: '/assets/aistudio/image_e4f77286.png',
  momentTwirl: '/assets/aistudio/image_fbbb4580.png',
};

export const CEREMONIES: CeremonyEvent[] = [
  /* Mehendi section commented out per request
  {
    id: 'mehendi',
    title: 'Mehendi Evening',
    dateLabel: '15-01-2027',
    timeLabel: '4:00 PM – 9:00 PM',
    venue: 'Nellore Courtyard',
    address: 'Kotamitta, Nellore',
    city: 'Nellore',
    dressCode: 'Emerald & Marigold Festive',
    image: IMAGES.mehendi,
    alt: 'Mehendi Evening celebration with floral decor and henna',
    startIso: '20270115T160000',
    endIso: '20270115T210000',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Kotamitta,+Nellore&travelmode=driving',
  },
  */
  {
    id: 'nikah',
    title: 'Nikah Ceremony',
    dateLabel: '17-01-2027',
    hijriLabel: "9th Sha'ban 1448 AH",
    timeLabel: '4:00 PM (Asar)',
    venue: 'Masjid-e-Khadija',
    address: 'Kotamitta, Nellore',
    city: 'Nellore',
    dressCode: 'Ivory, Champagne & Royal Crimson',
    image: IMAGES.nikah,
    alt: 'Nikah Ceremony at Masjid-e-Khadija, Kotamitta',
    startIso: '20270117T160000',
    endIso: '20270117T180000',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Masjid-e-Khadija,+Kotamitta,+Nellore&travelmode=driving',
  },
  {
    id: 'walima',
    title: 'Valima Reception',
    dateLabel: '17-01-2027',
    timeLabel: '7:00 PM',
    venue: 'HNR Convention Hall',
    address: 'Magunta Layout, Nellore (Near Sri Venkateshwara Swamy Temple)',
    city: 'Nellore',
    dressCode: 'Evening Formal & Silk Heritage',
    image: IMAGES.walima,
    alt: 'Valima Reception at HNR Convention Hall, Magunta Layout, Nellore',
    startIso: '20270117T190000',
    endIso: '20270117T223000',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=HNR+Convention+Hall,+Magunta+Layout,+Nellore&travelmode=driving',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'momentPortrait',
    src: IMAGES.momentPortrait,
    alt: 'Ameera and Faheem standing together in engagement attire with floral garlands',
    caption: 'Engagement Portraits',
    subtitle: 'Clothed in joy, garlands of roses, and the warmth of our families.',
  },
  {
    id: 'momentEngagement',
    src: IMAGES.momentEngagement,
    alt: 'Ameera and Faheem smiling together at their engagement celebration',
    caption: 'Happy Engagement',
    subtitle: 'Celebrating the sweet beginning of our forever together.',
    wide: true,
  },
  {
    id: 'momentTwirl',
    src: IMAGES.momentTwirl,
    alt: 'Faheem holding Ameera hand as she twirls gracefully',
    caption: 'A Joyful Twirl',
    subtitle: 'Laughter, grace, and a promise carried in every step.',
  },
  {
    id: 'rings',
    src: IMAGES.galleryRings,
    alt: 'Bride henna-adorned hand with engagement ring resting on groom sherwani',
    caption: 'Rings & Henna',
    subtitle: 'A sacred promise sealed in faith, grace, and timeless devotion.',
    objectPos: 'center',
  },
  {
    id: 'aisle',
    src: IMAGES.galleryAisle,
    alt: 'Ameera and Faheem holding fingers together with engagement rings',
    caption: 'Ameera & Faheem',
    subtitle: 'Two hearts, one dua — stepping together into our forever.',
    wide: true,
    objectPos: 'center',
  },
  {
    id: 'hands',
    src: IMAGES.galleryHands,
    alt: 'Close-up of Ameera and Faheem holding hands with engagement rings and red roses',
    caption: 'Hand in Hand',
    subtitle: 'With gratitude to our families as our new chapter begins.',
    objectPos: 'center',
  },
];

export function buildGoogleCalendarUrl(event: CeremonyEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Faheem & Ameera — ${event.title}`,
    dates: `${event.startIso}/${event.endIso}`,
    location: `${event.venue}, ${event.address}`,
    details: `${INVITATION_TITLE}. With the blessings of Allah and the love of our families, join Ameera Muskan & Faheem Khan.`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsEvent(event?: CeremonyEvent): void {
  const target = event ?? CEREMONIES.find((c) => c.id === 'nikah') ?? CEREMONIES[0];
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Faheem & Ameera Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${target.id}-faheem-ameera-2027@wedding`,
    `SUMMARY:Faheem & Ameera — ${target.title}`,
    `DTSTART:${target.startIso}`,
    `DTEND:${target.endIso}`,
    `LOCATION:${target.venue}, ${target.address}`,
    `DESCRIPTION:${INVITATION_TITLE}. With the blessings of Allah and the love of our families, we begin our beautiful journey together.`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Faheem & Ameera Wedding Ceremony tomorrow',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Faheem & Ameera Wedding Ceremony in 1 hour',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${target.id}-faheem-ameera.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
