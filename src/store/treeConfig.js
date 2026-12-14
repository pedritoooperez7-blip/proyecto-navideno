// Configuración por defecto del árbol + temas

export const THEMES = {
  classic: {
    id: 'classic',
    name: { es: 'Clásico', en: 'Classic' },
    premium: false,
    treeColor: '#1f4d3a',
    ornamentColors: ['#b8893b', '#8f2a2a', '#c9a85c', '#e8dcc4'],
    lightColor: '#ffd98a',
    starColor: '#c9a85c',
  },
  snow: {
    id: 'snow',
    name: { es: 'Nevado', en: 'Snow' },
    premium: false,
    treeColor: '#2a5a45',
    ornamentColors: ['#e8f0f5', '#a8c5d4', '#d4e4ec', '#ffffff'],
    lightColor: '#e0f0ff',
    starColor: '#f0f8ff',
  },
  elegant: {
    id: 'elegant',
    name: { es: 'Elegante', en: 'Elegant' },
    premium: true,
    treeColor: '#1a3a2a',
    ornamentColors: ['#c9a85c', '#d4af37', '#f5e6c8', '#8b7355'],
    lightColor: '#ffe4a0',
    starColor: '#ffd700',
  },
  night: {
    id: 'night',
    name: { es: 'Noche Dorada', en: 'Golden Night' },
    premium: true,
    treeColor: '#0f2a1f',
    ornamentColors: ['#b8860b', '#daa520', '#ffd700', '#fff8dc'],
    lightColor: '#ffcc66',
    starColor: '#ffec8b',
  },
  crimson: {
    id: 'crimson',
    name: { es: 'Carmesí', en: 'Crimson' },
    premium: true,
    treeColor: '#1f3d2a',
    ornamentColors: ['#8b0000', '#c41e3a', '#ff6b6b', '#f5d0c5'],
    lightColor: '#ffaaaa',
    starColor: '#ffd700',
  },
};

export const DEFAULT_TREE = {
  theme: 'classic',
  message: '',
  lightIntensity: 1,
  ornamentDensity: 'normal', // normal | dense (premium)
  starStyle: 'simple', // simple | sparkle (premium)
  showWatermark: true,
};

export const DEFAULT_USER = {
  stars: 25, // estrellas iniciales de bienvenida
  isPremium: false,
  treesCreated: 0,
};

export function getTheme(themeId) {
  return THEMES[themeId] || THEMES.classic;
}
