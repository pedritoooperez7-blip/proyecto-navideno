// Utilidades para codificar / decodificar la configuración del árbol en la URL

export function encodeTree(tree) {
  try {
    const payload = {
      t: tree.theme,
      m: tree.message || '',
      li: tree.lightIntensity ?? 1,
      d: tree.ornamentDensity === 'dense' ? 1 : 0,
      s: tree.starStyle === 'sparkle' ? 1 : 0,
      w: tree.showWatermark === false ? 0 : 1,
    };
    const json = JSON.stringify(payload);
    // base64 url-safe
    return btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  } catch {
    return null;
  }
}

export function decodeTree(encoded) {
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(escape(atob(base64)));
    const data = JSON.parse(json);
    return {
      theme: data.t || 'classic',
      message: data.m || '',
      lightIntensity: typeof data.li === 'number' ? data.li : 1,
      ornamentDensity: data.d === 1 ? 'dense' : 'normal',
      starStyle: data.s === 1 ? 'sparkle' : 'simple',
      showWatermark: data.w !== 0,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(tree) {
  const encoded = encodeTree(tree);
  if (!encoded) return window.location.href;

  const url = new URL(window.location.href);
  // Limpiamos posibles parámetros previos
  url.search = '';
  url.hash = '';
  url.searchParams.set('tree', encoded);
  return url.toString();
}

export function getSharedTreeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('tree');
  if (!encoded) return null;
  return decodeTree(encoded);
}
