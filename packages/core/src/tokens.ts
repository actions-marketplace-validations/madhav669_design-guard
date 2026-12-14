import type { DesignTokens, ComponentSpec } from './types.js';

/**
 * Default design tokens used when no custom token file is provided.
 */
export const DEFAULT_TOKENS: DesignTokens = {
  colors: {
    'primary-500': '#3b82f6',
    'primary-600': '#2563eb',
    'primary-700': '#1d4ed8',
    'surface-0': '#ffffff',
    'surface-50': '#f8fafc',
    'surface-900': '#0f172a',
    'surface-950': '#020617',
    'text-primary': '#0f172a',
    'text-muted': '#64748b',
    'danger-500': '#ef4444',
    'success-500': '#22c55e',
    'warning-500': '#f59e0b',
    'border-subtle': '#e2e8f0',
  },
  spacing: {
    '1': '4px',
    '2': '8px',
    '3': '12px',
    '4': '16px',
    '6': '24px',
    '8': '32px',
    '12': '48px',
  },
  radii: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  typography: {
    'body-sm': '14px',
    'body-md': '16px',
    'heading-sm': '18px',
    'heading-md': '24px',
    'heading-lg': '32px',
  },
};

/**
 * Default approved component specs for the Design System Registry.
 */
export const DEFAULT_COMPONENTS: ComponentSpec[] = [
  {
    name: 'Button',
    description: 'Primary interactive action trigger with built-in focus ring, loading state, and variants.',
    replacesRawElements: ['button'],
    requiredProps: ['variant'],
    deprecatedProps: {
      isDisabled: 'disabled',
      onPress: 'onClick',
    },
    allowedVariants: ['primary', 'secondary', 'ghost', 'danger'],
    frameworks: ['react', 'nextjs', 'react-native', 'svelte', 'vue', 'swift', 'kotlin'],
    importPath: {
      react: '@ds/ui',
      nextjs: '@ds/ui',
      'react-native': '@ds/native',
      svelte: '@ds/svelte',
      vue: '@ds/vue',
    },
  },
  {
    name: 'Text',
    description: 'Typography primitive enforcing scale tokens and semantic tags.',
    replacesRawElements: ['p', 'span', 'h1', 'h2', 'h3'],
    allowedVariants: ['body-sm', 'body-md', 'heading-sm', 'heading-md', 'heading-lg'],
    frameworks: ['react', 'nextjs', 'react-native', 'svelte', 'vue', 'swift', 'kotlin'],
    importPath: {
      react: '@ds/ui',
      nextjs: '@ds/ui',
      'react-native': '@ds/native',
      svelte: '@ds/svelte',
      vue: '@ds/vue',
    },
  },
  {
    name: 'Input',
    description: 'Accessible form input with label binding and validation state.',
    replacesRawElements: ['input'],
    requiredProps: ['aria-label'],
    deprecatedProps: {
      isInvalid: 'aria-invalid',
    },
    frameworks: ['react', 'nextjs', 'react-native', 'svelte', 'vue', 'swift', 'kotlin'],
    importPath: {
      react: '@ds/ui',
      nextjs: '@ds/ui',
      'react-native': '@ds/native',
      svelte: '@ds/svelte',
      vue: '@ds/vue',
    },
  },
];

/**
 * Normalizes a hex color (e.g. #fff -> #ffffff, uppercase -> lowercase).
 */
export function normalizeHexColor(value: string): string | null {
  const trimmed = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(trimmed)) {
    return trimmed;
  }
  if (/^#[0-9a-f]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return null;
}

/**
 * Looks up a matching color token name for a raw hex literal.
 */
export function matchColorToken(
  rawColor: string,
  tokens: DesignTokens
): string | null {
  const normalized = normalizeHexColor(rawColor);
  if (!normalized) return null;

  for (const [tokenName, tokenValue] of Object.entries(tokens.colors)) {
    if (normalizeHexColor(tokenValue) === normalized) {
      return tokenName;
    }
  }
  return null;
}

/**
 * Looks up a matching spacing token name for a raw CSS pixel/dp/pt value.
 */
export function matchSpacingToken(
  rawValue: string,
  tokens: DesignTokens
): string | null {
  const trimmed = rawValue.trim().toLowerCase();
  const numericOnly = trimmed.replace(/\.?(px|dp|pt)$/, '');

  for (const [tokenName, tokenValue] of Object.entries(tokens.spacing)) {
    const tokenNumeric = tokenValue.trim().toLowerCase().replace(/\.?(px|dp|pt)$/, '');
    if (trimmed === tokenValue.toLowerCase() || numericOnly === tokenNumeric) {
      return tokenName;
    }
  }
  return null;
}
