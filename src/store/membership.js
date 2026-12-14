export const ATELIER_STARS = 48;
export const LUMEN_STARS = 12;

export const LIMITS = {
  lumen: { message: 80, intensity: 1.15 },
  atelier: { message: 160, intensity: 1.8 },
};

const ATELIER_CODES = ['CASA2026', 'ATELIER', 'LUMINA'];

export function isAtelierCode(value) {
  const code = String(value || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');
  return ATELIER_CODES.includes(code);
}

export function makeMemberNumber() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `LUM-26-${n}`;
}

export const membershipCopy = {
  es: {
    eyebrow: 'Membresía',
    title: 'Dos plazas en la casa',
    lead: 'Lumen está abierta. Atelier es la temporada privada: todos los temas, más detalle y el árbol sin marca.',
    current: 'Tu plaza',
    courtesy: 'Ofrecida por la casa esta Navidad.',
    join: 'Entrar en Atelier',
    nameLabel: 'Nombre en la plaza',
    namePh: 'Tu nombre',
    nameHint: 'Queda en tu tarjeta de miembro, solo en este dispositivo.',
    confirm: 'Confirmar plaza',
    back: 'Volver',
    leave: 'Dejar Atelier',
    leaveTitle: 'Volver a Lumen',
    leaveBody: 'Dejas los temas privados y la estrella viva. La dedicatoria se conserva.',
    leaveConfirm: 'Sí, volver a Lumen',
    stay: 'Seguir en Atelier',
    cardHouse: 'Navidad Lumen',
    cardSeason: 'Temporada 2026',
    close: 'Cerrar',
    lumenName: 'Lumen',
    lumenKicker: 'Casa abierta',
    atelierName: 'Atelier',
    atelierKicker: 'Temporada privada',
    addName: 'Poner el nombre en la tarjeta',
    lumenBenefits: [
      'Temas Clásico y Nevado',
      'Dedicatoria breve',
      'Enlace para compartir',
      '12 estrellas para regalar',
    ],
    atelierBenefits: [
      'Todos los temas, incluida Noche Dorada',
      'Adorno denso y estrella viva',
      'Dedicatoria larga',
      'El árbol se comparte sin marca',
      '48 estrellas de cortesía',
    ],
  },
  en: {
    eyebrow: 'Membership',
    title: 'Two seats in the house',
    lead: 'Lumen is open. Atelier is the private season: every theme, finer detail, and a tree without the mark.',
    current: 'Your seat',
    courtesy: 'Offered by the house this Christmas.',
    join: 'Enter Atelier',
    nameLabel: 'Name on the seat',
    namePh: 'Your name',
    nameHint: 'It appears on your member card, only on this device.',
    confirm: 'Confirm seat',
    back: 'Back',
    leave: 'Leave Atelier',
    leaveTitle: 'Return to Lumen',
    leaveBody: 'You leave the private themes and the living star. Your dedication stays.',
    leaveConfirm: 'Yes, return to Lumen',
    stay: 'Stay in Atelier',
    cardHouse: 'Navidad Lumen',
    cardSeason: 'Season 2026',
    close: 'Close',
    lumenName: 'Lumen',
    lumenKicker: 'Open house',
    atelierName: 'Atelier',
    atelierKicker: 'Private season',
    addName: 'Put a name on the card',
    lumenBenefits: [
      'Classic and Snow themes',
      'A short dedication',
      'A link to share',
      '12 stars to give',
    ],
    atelierBenefits: [
      'Every theme, including Golden Night',
      'Dense ornaments and a living star',
      'A long dedication',
      'The tree is shared without the mark',
      '48 courtesy stars',
    ],
  },
};
