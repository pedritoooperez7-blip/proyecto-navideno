import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_TREE, DEFAULT_USER, getTheme } from '../store/treeConfig';
import { ATELIER_STARS, LIMITS, makeMemberNumber } from '../store/membership';
import { getSharedTreeFromUrl } from '../utils/share';

const STORAGE_KEY = 'navidad-lumen-v1';

function normalizeUser(raw = {}) {
  const plan = raw.plan === 'atelier' || raw.isPremium ? 'atelier' : 'lumen';
  return {
    ...DEFAULT_USER,
    stars: typeof raw.stars === 'number' ? raw.stars : DEFAULT_USER.stars,
    plan,
    isPremium: plan === 'atelier',
    member: raw.member || null,
    treesCreated: raw.treesCreated || 0,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { tree: { ...DEFAULT_TREE }, user: normalizeUser() };
    const parsed = JSON.parse(raw);
    return {
      tree: { ...DEFAULT_TREE, ...parsed.tree },
      user: normalizeUser(parsed.user),
    };
  } catch {
    return { tree: { ...DEFAULT_TREE }, user: normalizeUser() };
  }
}

export default function useTreeStore() {
  const sharedFromUrl = getSharedTreeFromUrl();

  const [tree, setTree] = useState(() => {
    if (sharedFromUrl) {
      return { ...DEFAULT_TREE, ...sharedFromUrl };
    }
    return loadState().tree;
  });

  const [user, setUser] = useState(() => loadState().user);
  const [isSharedView, setIsSharedView] = useState(!!sharedFromUrl);

  // Persistencia solo cuando no estamos en modo compartido
  useEffect(() => {
    if (isSharedView) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tree, user }));
  }, [tree, user, isSharedView]);

  const theme = getTheme(tree.theme);

  const updateTree = useCallback((partial) => {
    setTree((prev) => ({ ...prev, ...partial }));
  }, []);

  const setTheme = useCallback(
    (themeId) => {
      const t = getTheme(themeId);
      if (t.premium && !user.isPremium) return false;
      updateTree({ theme: themeId });
      return true;
    },
    [user.isPremium, updateTree]
  );

  const spendStars = useCallback((amount) => {
    let success = false;
    setUser((prev) => {
      if (prev.stars < amount) return prev;
      success = true;
      return { ...prev, stars: prev.stars - amount };
    });
    return success;
  }, []);

  const joinAtelier = useCallback((name) => {
    const clean = name.trim().slice(0, 40);
    if (!clean) return false;

    setUser((prev) => {
      const alreadyGranted = Boolean(prev.member?.granted);
      return {
        ...prev,
        plan: 'atelier',
        isPremium: true,
        stars: alreadyGranted ? prev.stars : Math.max(prev.stars, ATELIER_STARS),
        member: {
          name: clean,
          number: prev.member?.number || makeMemberNumber(),
          since: prev.member?.since || new Date().toISOString(),
          granted: true,
        },
      };
    });

    setTree((prev) => ({
      ...prev,
      showWatermark: false,
      ornamentDensity: 'dense',
      starStyle: 'sparkle',
    }));
    return true;
  }, []);

  const leaveAtelier = useCallback(() => {
    setUser((prev) => ({
      ...prev,
      plan: 'lumen',
      isPremium: false,
    }));
    setTree((prev) => ({
      ...prev,
      theme: getTheme(prev.theme).premium ? 'classic' : prev.theme,
      showWatermark: true,
      ornamentDensity: 'normal',
      starStyle: 'simple',
      lightIntensity: Math.min(prev.lightIntensity ?? 1, LIMITS.lumen.intensity),
      message: (prev.message || '').slice(0, LIMITS.lumen.message),
    }));
  }, []);

  const exitSharedView = useCallback(() => {
    // Volvemos al árbol del usuario
    const saved = loadState();
    setTree(saved.tree);
    setIsSharedView(false);
    // Limpiamos la URL
    const url = new URL(window.location.href);
    url.searchParams.delete('tree');
    window.history.replaceState({}, '', url.pathname + url.search);
  }, []);

  return {
    tree,
    user,
    theme,
    isSharedView,
    updateTree,
    setTheme,
    spendStars,
    joinAtelier,
    leaveAtelier,
    exitSharedView,
  };
}
