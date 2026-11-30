export const isBrowser = typeof window !== 'undefined';
export const isMobile = isBrowser ? window.matchMedia('(pointer: coarse)').matches : false;
export const canUseDOM: boolean =
  typeof window !== 'undefined' &&
  typeof window.document !== 'undefined' &&
  typeof window.document.createElement !== 'undefined';
export const isApple: boolean = canUseDOM && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

/**
 * GitHub Pages serves a project repo from /<repo-name>. The deploy workflow sets NEXT_PUBLIC_BASE_PATH
 * so links that don't go through next/link (plain <a>, <link> tags, the resume PDF) still resolve.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const withBasePath = (path: string): string => `${basePath}${path}`;
export const siteUrl = `https://joshua-lynch.github.io${basePath}`;
