/**
 * Shared FontAwesome icon & color theme mapping for every tool slug.
 * Used by Astro components (ToolIcon.astro, ToolCard.astro) and Preact islands (SearchBar.tsx).
 */
export interface ToolIconMeta {
  icon: string;
  badgeClass: string;
  cardBorderClass: string;
}

type ColorTheme = {
  badgeClass: string;
  cardBorderClass: string;
};

const COLOR_THEMES = {
  brand: {
    badgeClass: 'bg-brand-500/10 text-brand-600 dark:bg-brand-500/20 dark:text-brand-400 ring-1 ring-brand-500/15',
    cardBorderClass: 'border-brand-300/80 dark:border-brand-700/60 hover:border-brand-500 dark:hover:border-brand-400 hover:shadow-brand-500/10',
  },
  emerald: {
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 ring-1 ring-emerald-500/15',
    cardBorderClass: 'border-emerald-300/80 dark:border-emerald-800/70 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-emerald-500/10',
  },
  purple: {
    badgeClass: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 ring-1 ring-purple-500/15',
    cardBorderClass: 'border-purple-300/80 dark:border-purple-800/70 hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-purple-500/10',
  },
  blue: {
    badgeClass: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 ring-1 ring-blue-500/15',
    cardBorderClass: 'border-blue-300/80 dark:border-blue-800/70 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-blue-500/10',
  },
  amber: {
    badgeClass: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 ring-1 ring-amber-500/15',
    cardBorderClass: 'border-amber-300/80 dark:border-amber-800/70 hover:border-amber-500 dark:hover:border-amber-500 hover:shadow-amber-500/10',
  },
  teal: {
    badgeClass: 'bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400 ring-1 ring-teal-500/15',
    cardBorderClass: 'border-teal-300/80 dark:border-teal-800/70 hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-teal-500/10',
  },
  cyan: {
    badgeClass: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 ring-1 ring-cyan-500/15',
    cardBorderClass: 'border-cyan-300/80 dark:border-cyan-800/70 hover:border-cyan-500 dark:hover:border-cyan-500 hover:shadow-cyan-500/10',
  },
  indigo: {
    badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 ring-1 ring-indigo-500/15',
    cardBorderClass: 'border-indigo-300/80 dark:border-indigo-800/70 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-indigo-500/10',
  },
  violet: {
    badgeClass: 'bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 ring-1 ring-violet-500/15',
    cardBorderClass: 'border-violet-300/80 dark:border-violet-800/70 hover:border-violet-500 dark:hover:border-violet-500 hover:shadow-violet-500/10',
  },
  rose: {
    badgeClass: 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 ring-1 ring-rose-500/15',
    cardBorderClass: 'border-rose-300/80 dark:border-rose-800/70 hover:border-rose-500 dark:hover:border-rose-500 hover:shadow-rose-500/10',
  },
  red: {
    badgeClass: 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 ring-1 ring-red-500/15',
    cardBorderClass: 'border-red-300/80 dark:border-red-800/70 hover:border-red-500 dark:hover:border-red-500 hover:shadow-red-500/10',
  },
  orange: {
    badgeClass: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 ring-1 ring-orange-500/15',
    cardBorderClass: 'border-orange-300/80 dark:border-orange-800/70 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-orange-500/10',
  },
  fuchsia: {
    badgeClass: 'bg-fuchsia-500/10 text-fuchsia-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/15',
    cardBorderClass: 'border-fuchsia-300/80 dark:border-fuchsia-800/70 hover:border-fuchsia-500 dark:hover:border-fuchsia-500 hover:shadow-fuchsia-500/10',
  },
  sky: {
    badgeClass: 'bg-sky-500/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400 ring-1 ring-sky-500/15',
    cardBorderClass: 'border-sky-300/80 dark:border-sky-800/70 hover:border-sky-500 dark:hover:border-sky-500 hover:shadow-sky-500/10',
  },
} satisfies Record<string, ColorTheme>;

function defineIcon(icon: string, color: keyof typeof COLOR_THEMES): ToolIconMeta {
  return { icon, ...COLOR_THEMES[color] };
}

const DEFAULT_ICON: ToolIconMeta = defineIcon('fa-solid fa-wand-magic-sparkles', 'brand');

export const TOOL_ICON_MAP: Record<string, ToolIconMeta> = {
  'remove-metadata': defineIcon('fa-solid fa-shield-halved', 'emerald'),
  'compress-image': defineIcon('fa-solid fa-compress', 'purple'),
  'jpg-to-png': defineIcon('fa-solid fa-right-left', 'blue'),
  'png-to-jpg': defineIcon('fa-solid fa-image', 'amber'),
  'convert-to-webp': defineIcon('fa-solid fa-bolt', 'teal'),
  'webp-to-png': defineIcon('fa-solid fa-images', 'cyan'),
  'webp-to-jpg': defineIcon('fa-solid fa-photo-film', 'indigo'),
  'convert-avif': defineIcon('fa-solid fa-wand-magic-sparkles', 'violet'),
  'image-to-pdf': defineIcon('fa-solid fa-file-image', 'rose'),
  'merge-pdf': defineIcon('fa-solid fa-layer-group', 'red'),
  'split-pdf': defineIcon('fa-solid fa-scissors', 'orange'),
  'compress-pdf': defineIcon('fa-solid fa-file-zipper', 'emerald'),
  'page-designer': defineIcon('fa-solid fa-pen-ruler', 'fuchsia'),
  'pdf-to-images': defineIcon('fa-solid fa-file-export', 'amber'),
  'edit-spreadsheet': defineIcon('fa-solid fa-table', 'emerald'),
  'markdown-editor': defineIcon('fa-brands fa-markdown', 'indigo'),
  'word-counter': defineIcon('fa-solid fa-align-left', 'sky'),
};

export function getToolIconMeta(slug: string): ToolIconMeta {
  return TOOL_ICON_MAP[slug] ?? DEFAULT_ICON;
}
