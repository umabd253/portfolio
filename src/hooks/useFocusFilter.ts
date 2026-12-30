import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES, type CategoryId } from '../types/project';

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));

function parseFocusParam(): CategoryId {
  if (typeof window === 'undefined') return 'all';
  const raw = new URLSearchParams(window.location.search).get('focus')?.toLowerCase().trim();
  if (raw && VALID_CATEGORIES.has(raw)) {
    return raw as CategoryId;
  }
  return 'all';
}

export function useFocusFilter() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>(() => parseFocusParam());

  useEffect(() => {
    const handlePopState = () => {
      setActiveCategory(parseFocusParam());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const selectCategory = useCallback((category: CategoryId) => {
    setActiveCategory(category);

    const url = new URL(window.location.href);
    if (category === 'all') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', category);
    }

    const next = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState({}, '', next);
  }, []);

  return { activeCategory, selectCategory };
}
