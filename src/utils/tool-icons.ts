/**
 * Shared FontAwesome icon & color theme mapping for every tool slug.
 * Used by both Astro components (ToolIcon.astro) and Preact islands (SearchBar.tsx).
 */
export interface ToolIconMeta {
  icon: string;
  badgeClass: string;
}

const DEFAULT_ICON: ToolIconMeta = {
  icon: 'fa-solid fa-wand-magic-sparkles',
  badgeClass: 'bg-brand-500/10 text-brand-600 dark:bg-brand-500/20 dark:text-brand-400 ring-1 ring-brand-500/15',
};

export const TOOL_ICON_MAP: Record<string, ToolIconMeta> = {
  'remove-metadata': {
    icon: 'fa-solid fa-shield-halved',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 ring-1 ring-emerald-500/15',
  },
  'compress-image': {
    icon: 'fa-solid fa-compress',
    badgeClass: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 ring-1 ring-purple-500/15',
  },
  'jpg-to-png': {
    icon: 'fa-solid fa-right-left',
    badgeClass: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 ring-1 ring-blue-500/15',
  },
  'png-to-jpg': {
    icon: 'fa-solid fa-image',
    badgeClass: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 ring-1 ring-amber-500/15',
  },
  'convert-to-webp': {
    icon: 'fa-solid fa-bolt',
    badgeClass: 'bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400 ring-1 ring-teal-500/15',
  },
  'webp-to-png': {
    icon: 'fa-solid fa-images',
    badgeClass: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 ring-1 ring-cyan-500/15',
  },
  'webp-to-jpg': {
    icon: 'fa-solid fa-photo-film',
    badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 ring-1 ring-indigo-500/15',
  },
  'convert-avif': {
    icon: 'fa-solid fa-wand-magic-sparkles',
    badgeClass: 'bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 ring-1 ring-violet-500/15',
  },
  'image-to-pdf': {
    icon: 'fa-solid fa-file-image',
    badgeClass: 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 ring-1 ring-rose-500/15',
  },
  'merge-pdf': {
    icon: 'fa-solid fa-layer-group',
    badgeClass: 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 ring-1 ring-red-500/15',
  },
  'split-pdf': {
    icon: 'fa-solid fa-scissors',
    badgeClass: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 ring-1 ring-orange-500/15',
  },
  'compress-pdf': {
    icon: 'fa-solid fa-file-zipper',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 ring-1 ring-emerald-500/15',
  },
  'page-designer': {
    icon: 'fa-solid fa-pen-ruler',
    badgeClass: 'bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/15',
  },
  'pdf-to-images': {
    icon: 'fa-solid fa-file-export',
    badgeClass: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 ring-1 ring-amber-500/15',
  },
  'edit-spreadsheet': {
    icon: 'fa-solid fa-table',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 ring-1 ring-emerald-500/15',
  },
  'markdown-editor': {
    icon: 'fa-brands fa-markdown',
    badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 ring-1 ring-indigo-500/15',
  },
  'word-counter': {
    icon: 'fa-solid fa-align-left',
    badgeClass: 'bg-sky-500/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400 ring-1 ring-sky-500/15',
  },
};

export function getToolIconMeta(slug: string): ToolIconMeta {
  return TOOL_ICON_MAP[slug] ?? DEFAULT_ICON;
}
