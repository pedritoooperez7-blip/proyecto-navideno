import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_TREE, DEFAULT_USER, getTheme } from '../store/treeConfig';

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
  const [tree, setTree] = useState(() => loadState().tree);
  const [user, setUser] = useState(() => loadState().user);

  // Persistencia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tree, user }));
  }, [tree, user]);

  const theme = getTheme(tree.theme);

  const updateTree = useCallback((partial) => {
    setTree((prev) => ({ ...prev, ...partial }));
  }, []);

  const setTheme = useCallback(
    (themeId) => {
      const t = getTheme(themeId);
      // Si es premium y el usuario no lo es, no permitimos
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
    setUser((prev) => {
      if (prev.stars < amount) return prev;
      return { ...prev, stars: prev.stars - amount };
    });
    return user.stars >= amount;
  }, [user.stars]);

  const unlockPremium = useCallback(() => {
    setUser((prev) => ({ ...prev, isPremium: true }));
  }, []);

  // Simulación de compra de estrellas (luego será Stripe)
  const buyStars = useCallback(
    (pack) => {
      // packs: { id, stars, price }
      addStars(pack.stars);
      return true;
    },
    [addStars]
  );

  return {
    tree,
    user,
    theme,
    updateTree,
    setTheme,
    addStars,
    spendStars,
    unlockPremium,
    buyStars,
  };
}
