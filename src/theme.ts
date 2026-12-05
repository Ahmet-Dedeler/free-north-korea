'use client';

import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

type ThemeState = { theme: Theme };
const Ctx = createContext<ThemeState>({ theme: 'light' });

function syncDarkReaderLock(dark: boolean) {
  const existing = document.head.querySelector('meta[name="darkreader-lock"]');
  if (dark && !existing) {
    const meta = document.createElement('meta');
    meta.name = 'darkreader-lock';
    document.head.appendChild(meta);
  } else if (!dark && existing) {
    existing.remove();
  }
}

/**
 * Follows the user's OS/device theme preference (prefers-color-scheme).
 * The effective theme is written to <html data-theme>, so CSS and MapLibre
 * stay in sync. layout.tsx does the same before first paint to avoid a flash.
 * Emits <meta name="darkreader-lock"> while dark mode is active (and switches
 * to native dark mode if Dark Reader tries to run on light mode) so Dark Reader
 * never corrupts our dark tokens or SVG chart text/strokes.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    const m = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    let drForced = !m.matches && (root.dataset.theme === 'dark' || root.hasAttribute('data-darkreader-mode'));

    const update = () => {
      const next: Theme = m.matches || drForced ? 'dark' : 'light';
      setTheme(next);
      root.dataset.theme = next;
      syncDarkReaderLock(next === 'dark');
    };
    update();
    m.addEventListener('change', update);

    const obs = new MutationObserver(() => {
      if (root.hasAttribute('data-darkreader-mode')) {
        drForced = true;
        update();
      }
    });
    obs.observe(root, { attributes: true, attributeFilter: ['data-darkreader-mode'] });

    return () => {
      m.removeEventListener('change', update);
      obs.disconnect();
    };
  }, []);

  return createElement(Ctx.Provider, { value: { theme } }, children);
}

/** Current theme. Maps subscribe to this to swap basemaps when system theme flips. */
export function useTheme() {
  return useContext(Ctx);
}

/** Effective theme straight from <html data-theme> (set before first paint). Use for things created once on mount, like a map. */
export const domTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

