/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DEFAULT_VARIANT, ResumeVariant } from '../constants';

interface VariantModule {
  variant?: ResumeVariant;
}

function loadLocalVariants(): ResumeVariant[] {
  // Double safety: only load local variants in dev mode (AI Studio preview / local npm run dev).
  // In production builds or on GitHub Actions where src/local-variants/ does not exist,
  // import.meta.glob safely resolves to an empty object.
  if (!import.meta.env.DEV) {
    return [];
  }

  const modules = import.meta.glob<VariantModule>('../local-variants/*.ts', {
    eager: true
  });

  return Object.values(modules)
    .map((mod) => mod.variant)
    .filter((v): v is ResumeVariant => Boolean(v && v.id && v.label))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export const AVAILABLE_VARIANTS: ResumeVariant[] = [
  DEFAULT_VARIANT,
  ...loadLocalVariants()
];
