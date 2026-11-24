'use client';

import dynamic from 'next/dynamic';
import type { TitleArtworkSlug } from '@/lib/title-artwork';
import type { TextWorkspace } from './TextToolLayout';

const CursedTextGeneratorTool = dynamic(() => import('./CursedTextGeneratorTool'));
const NumberFontTool = dynamic(() => import('./NumberFontTool'));
const AnimatedFontTool = dynamic(() => import('./AnimatedFontTool'));
const LetterStylesTool = dynamic(() => import('./LetterStylesTool'));
const SonicArtworkTool = dynamic(() => import('./SonicArtworkTool'));
const SpidermanArtworkTool = dynamic(() => import('./SpidermanArtworkTool'));

export default function LetterToolBoundary({ slug, ...workspace }: Pick<TextWorkspace, 'config' | 'navigationItems' | 'pageTitle'> & {
  slug: 'cursed-text-generator' | 'letters-in-different-fonts' | 'number-font-generator' | 'animated-font-generator' | TitleArtworkSlug;
}) {
  if (slug === 'number-font-generator') return <NumberFontTool {...workspace} />;
  if (slug === 'animated-font-generator') return <AnimatedFontTool />;
  if (slug === 'sonic-font-generator') return <SonicArtworkTool />;
  if (slug === 'spiderman-font-generator') return <SpidermanArtworkTool />;
  if (slug === 'letters-in-different-fonts') return <LetterStylesTool {...workspace} />;
  return <CursedTextGeneratorTool {...workspace} />;
}
