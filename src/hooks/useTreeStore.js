import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_TREE, DEFAULT_USER, getTheme } from '../store/treeConfig';
import { getSharedTreeFromUrl } from '../utils/share';

const STORAGE_KEY = 'navidad-lumen-v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { tree: { ...DEFAULT_TREE }, user: { ...DEFAULT_USER } };
    const parsed = JSON.parse(raw);
    return {
      tree: { ...DEFAULT_TREE, ...parsed.tree },
      user: { ...DEFAULT_USER, ...parsed.user },
    };
  } catch {
    return { tree: { ...DEFAULT_TREE }, user: { ...DEFAULT_USER } };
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

  const addStars = useCallback((amount) => {
    setUser((prev) => ({ ...prev, stars: prev.stars + amount }));
  }, []);

  const spendStars = useCallback((amount) => {
    let success = false;
    setUser((prev) => {
      if (prev.stars < amount) return prev;
      success = true;
      return { ...prev, stars: prev.stars - amount };
    });
    return success;
  }, []);

  const unlockPremium = useCallback(() => {
    setUser((prev) => ({ ...prev, isPremium: true }));
  }, []);

  const buyStars = useCallback(
    (pack) => {
      addStars(pack.stars);
      return true;
    },
    [addStars]
  );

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
    addStars,
    spendStars,
    unlockPremium,
    buyStars,
    exitSharedView,
  };
}
