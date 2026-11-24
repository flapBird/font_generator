import { relatedNovemberGenerators } from '@/lib/november-generator-pages';
import FocusedTextGeneratorTool from './FocusedTextGeneratorTool';
import DiscoveryToolBoundary from './DiscoveryToolBoundary';
import LetterToolBoundary from './LetterToolBoundary';
import NovemberArtworkBoundary from './NovemberArtworkBoundary';
import { isNovemberArtworkSlug, novemberArtworkRelatedLinks, stencilLetterSlug } from '@/lib/november-artwork-catalog';
import { isDiscoveryArt, isDiscoveryText, discoveryStyleIds, discoverySamples, discoveryRelatedLinks } from '@/lib/discovery-catalog';
import OctoberToolBoundary from './OctoberToolBoundary';
import { isOctoberArt, isOctoberText } from '@/lib/october-catalog';

import { focusedTextSlugs } from '@/lib/generator-navigation';
import PlatformTextGeneratorTool from './PlatformTextGeneratorTool';
import { platformTextConfigs } from '@/lib/social-text';
import DiscordGeneratorTool from './DiscordGeneratorTool';
import ZalgoGeneratorTool from './ZalgoGeneratorTool';
import Link from 'next/link';
import GeneratorTool from './GeneratorTool';
import VisualGeneratorTool from './VisualGeneratorTool';
import MinecraftGeneratorTool from './MinecraftGeneratorTool';
import AsciiGeneratorTool from './AsciiGeneratorTool';
import ThreeDFontGeneratorTool from './ThreeDFontGeneratorTool';
import ResetPageScroll from './ResetPageScroll';
import { fandomPages, guidePages, stylePages, type PageDefinition } from '@/lib/data';
import { getGeneratorPageConfig, getStyleDefinition } from '@/lib/generator';
import { getGeneratorDefinition } from '@/lib/generator-registry';
import { generatorWorkspaceItems as generatorNavigationItems } from '@/lib/generator-workspace-navigation';
import { getPageSupplement } from '@/lib/page-supplements';
import { isTitleArtworkSlug } from '@/lib/title-artwork';
import { getSpecializedAbout, getSpecializedFaq, getSpecializedHowTo, getVisualGeneratorConfig } from '@/lib/visual-generator';

interface PageTemplateProps {
  page: PageDefinition;
  categoryPath: string;
  categoryName: string;
}

const pagesBySlug = new Map(
  [...stylePages, ...fandomPages, ...guidePages].map((page) => [page.slug, page]),
);

const getRelatedLinks = (slugs: string[]) =>
  slugs
    .map((slug) => {
      const relatedPage = pagesBySlug.get(slug);
      if (!relatedPage) return null;

      return {
        slug,
        href: relatedPage.category === 'guides' ? `/guides/${relatedPage.slug}` : `/${relatedPage.slug}`,
        title: relatedPage.title,
        description: relatedPage.description,
      };
    })
    .filter((link): link is { slug: string; href: string; title: string; description: string } => link !== null);

const cleanFaqQuestion = (question: string) =>
  question.replace(/\s+a:\s+.*$/i, '').trim();

function SanFranciscoContent() {
  return (
    <div className="space-y-12">
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">About the typeface</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">What is the San Francisco Font?</h2>
        <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-300">
          SF Pro is the primary sans-serif member of Apple&apos;s San Francisco system font family for Apple platforms. It is designed for clear interface typography across many sizes and screen densities. This generator requests the Apple system font stack; it does not host or distribute Apple font files.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
        <h2 className="text-2xl font-black text-slate-950 dark:text-white">SF Display vs SF Text</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-900">
            <h3 className="font-bold text-slate-950 dark:text-white">SF Display</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">A display-oriented direction for larger headlines, hero text, and product messaging where letterforms have more room.</p>
          </article>
          <article className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-900">
            <h3 className="font-bold text-slate-950 dark:text-white">SF Text</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">A text-oriented direction for labels, notifications, controls, and smaller interface copy where clarity is the priority.</p>
          </article>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">Modern Apple system fonts can apply optical sizing automatically. These two controls remain useful for comparing familiar display and text design directions in mockups.</p>
      </section>

      <section>
        <h2 className="text-2xl font-black text-slate-950 dark:text-white">San Francisco Font Weights</h2>
        <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">The comparison tool requests nine CSS weights from Thin 100 through Black 900. A browser or fallback font may map an unavailable weight to its nearest installed face, so the result can differ by device. Selecting a card applies that requested weight to the artwork preview and all exports.</p>
      </section>

      <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Official source</p>
        <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Get SF Pro</h2>
        <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">Download SF Pro only from Apple and review Apple&apos;s current license before using it. This site does not provide a font download.</p>
        <a href="https://developer.apple.com/fonts/" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-bold text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200">Apple&apos;s official SF Pro page →</a>
      </section>
    </div>
  );
}

export default function PageTemplate({
  page,
  categoryPath,
  categoryName,
}: PageTemplateProps) {
  const config = {
    ...getGeneratorPageConfig(page.slug, page.title, page.defaultStyleIds),
    initialText: page.title,
  };
  const definition = getGeneratorDefinition(page.slug);
  const octoberArt = isOctoberArt(page.slug);
  const octoberText = isOctoberText(page.slug);
  const discoveryArt = isDiscoveryArt(page.slug);
  const discoveryText = isDiscoveryText(page.slug);
  if (discoveryArt || discoveryText) {
    config.styleIds = discoveryStyleIds[page.slug] ?? [];
    config.initialText = discoverySamples[page.slug];
    config.resultIntro = page.description;
  }
  const baseVisualConfig = getVisualGeneratorConfig(page.slug);
  const visualConfig = baseVisualConfig;
  const isPlatform = Boolean(platformTextConfigs[page.slug]);
  const isZalgo = page.slug === 'zalgo-text-generator';
  const slug = page.slug;
  const isNovemberArtwork = isNovemberArtworkSlug(slug);
  const isTitleArtwork = isTitleArtworkSlug(slug);
  const isAnimated = slug === 'animated-font-generator';
  const isKeywordTool = isAnimated || slug === 'number-font-generator' || slug === 'cursed-text-generator' || slug === 'letters-in-different-fonts' || isTitleArtwork;
  const isDiscord = page.slug === 'discord-font-generator';
  const isAsciiGenerator = definition?.kind === 'ascii';
  const isThreeDGenerator = page.slug === '3d-font-generator';
  const isSanFrancisco = page.slug === 'san-francisco-font-generator';
  const isHybridGenerator = definition?.kind === 'hybrid';
  const isMinecraftGenerator = visualConfig?.engine === 'minecraft-renderer';
  const requiresVisualConfig = definition
    ? !isAnimated && !isThreeDGenerator && !octoberArt && !discoveryArt && !isTitleArtwork && !isNovemberArtwork && ['font-preview', 'meme', 'theme-logo', 'game-text', 'hybrid', 'directory'].includes(definition.kind)
    : false;
  if (requiresVisualConfig && !visualConfig) {
    throw new Error(`Generator ${page.slug} is registered as ${definition?.kind} but has no visual configuration.`);
  }
  if (visualConfig && definition?.kind === 'unicode') {
    throw new Error(`Generator ${page.slug} has a visual configuration but is still registered as Unicode-only.`);
  }
  const isSpecializedGenerator = isAnimated || Boolean(visualConfig) || isAsciiGenerator || isThreeDGenerator || octoberArt || discoveryArt || isTitleArtwork || isNovemberArtwork;
  const usesFontWorkspace = !isSpecializedGenerator;
  const specializedAbout = getSpecializedAbout(page.slug, page.title);
  const specializedFaq = getSpecializedFaq(page.slug, page.title);
  const specializedHowTo = getSpecializedHowTo(page.slug);
  const workflowSteps = page.workflowSteps ? page.workflowSteps.map(({ title, text }, index) => [String(index + 1), title, text]) : discoveryArt
    ? [['1', 'Enter your title', 'Use up to 120 characters for artwork, including manual line breaks.'], ['2', 'Choose your look', 'Pick a preset and adjust its colors, effects and layout.'], ['3', 'Download PNG', 'Wait for the preview to be ready, then save the banner or square artwork.']]
    : discoveryText
    ? [['1', 'Enter your text', 'Use the page example or enter your own short phrase.'], ['2', 'Choose the output', 'Compare styles and any page-specific decoration or formatting controls.'], ['3', 'Copy and check', 'Tap a result card and test it in the destination field.']]
    : page.slug === 'halloween-font-generator'
    ? [['1', 'Enter your message', 'Type once and choose Artwork or Copyable text. Both tabs use the same input.'], ['2', 'Explore the styles', 'Filter 24 artwork designs or 24 text styles. Artwork uses real typefaces with original scenes and effects.'], ['3', 'Copy or download', 'Copy a text card, download a PNG directly, or open Customize for colors, layout and transparent export.']]
    : octoberArt
    ? [['1', 'Enter your text', 'Type up to 120 characters, including manual line breaks.'], ['2', 'Choose a typeface', 'Select a real font, then customize size, alignment, canvas and colors.'], ['3', 'Download PNG', 'Wait for the preview to be ready and download the artwork. Copying characters does not preserve the typeface.']]
    : octoberText
    ? [['1', 'Enter text', 'Type a name or message in the shared workspace.'], ['2', 'Compare the results', page.slug === 'wingdings-font-generator' ? 'See letters-to-symbols and symbols-to-letters results together. Gaster mode affects encoding only.' : 'Choose a decoration using its icon and label, then compare the text styles.'], ['3', 'Copy and test', 'Tap a result card to copy, then test in the destination field.']]
    : isZalgo || isDiscord || isPlatform
    ? [
        ['1', 'Enter text', 'Type a short phrase in the input.'],
        ['2', isZalgo ? 'Compare the strengths' : isDiscord ? 'Choose the destination' : 'Choose a style', isZalgo ? 'Compare five strength cards; open Advanced settings for custom intensity and mark directions.' : isDiscord ? 'Use Unicode for display names or compare all six Markdown result cards for messages.' : 'Compare the live results and try any available styling options.'],
        ['3', 'Copy and test', 'Copy the output and check it in the intended app or field.'],
      ]
    : isThreeDGenerator
    ? [
        ['1', 'Enter text', 'Type a short title or up to three manual lines. The 3D preview updates immediately.'],
        ['2', 'Choose a 3D style', 'Apply a complete preset such as Gold, Chrome, Neon, Gaming, Bubble, or Retro.'],
        ['3', 'Customize the depth', 'Adjust extrusion, direction, perspective, colors, outline, shadow, font, and background.'],
        ['4', 'Download PNG', 'Export only the finished artwork at 2× resolution, with a transparent background when selected.'],
      ]
    : isSanFrancisco
    ? [
        ['1', 'Enter text', 'Type one phrase and see it update across every weight preview.'],
        ['2', 'Compare weights', 'Compare Thin through Black, then click the weight you want to use.'],
        ['3', 'Customize artwork', 'Choose Display or Text, set the size and colors, then open advanced effects if needed.'],
        ['4', 'Download', 'Export PNG, editable SVG, or faithful SVG from the live canvas.'],
      ]
    : isMinecraftGenerator
    ? [
        ['1', 'Enter text', 'Type a sign, MOTD, server title, label, or short heading.'],
        ['2', 'Choose mode and color', 'Use Game Text with the 16-color palette and inline codes, or switch to a textured Block Logo.'],
        ['3', 'Copy or download', 'Copy compatible formatting-code text, or export the exact artwork as PNG or faithful SVG.'],
      ]
    : [
        ['1', 'Enter text', 'Type a name, phrase, caption, or heading in the generator.'],
        ['2', 'Compare styles', isSpecializedGenerator ? 'Compare the page-specific rendered presets and adjust the visual controls.' : `Review the ${config.styleIds.length} page-specific recommendations or choose another style family.`],
        ['3', isSpecializedGenerator ? 'Download and use' : 'Copy and test', isSpecializedGenerator ? 'Export your finished result in the format that fits your project.' : 'Copy your preferred result and test it in the app or field where you plan to use it.'],
      ];
  const supplement = getPageSupplement(page.slug);
  const relatedLinks = getRelatedLinks(page.relatedSlugs).slice(0, 4);
  const additionalLinks = getRelatedLinks([...(discoveryRelatedLinks[slug] ?? []), ...(novemberArtworkRelatedLinks[slug] ?? []), ...(relatedNovemberGenerators[slug] ?? [])]);
  const generatedExamples = page.examples.slice(0, 4).map((example, index) => {
    if (isZalgo || isDiscord || isPlatform || octoberArt || octoberText || discoveryArt || discoveryText || isKeywordTool || isNovemberArtwork) return example;
    const styleId = config.styleIds[index % config.styleIds.length];
    const style = getStyleDefinition(styleId);
    return {
      before: example.before,
      after: style?.transform(example.before) ?? example.after,
      note: style?.name ?? example.note,
    };
  });

  return (
    <div className={`min-h-screen pb-20 pt-20 ${usesFontWorkspace ? 'text-workspace-page' : ''}`}>
      <ResetPageScroll routeKey={page.slug} />
      <div className={`mx-auto px-4 sm:px-6 ${usesFontWorkspace ? "max-w-[1536px] lg:px-16" : "max-w-6xl lg:px-8"}`}>
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400 sm:mb-5">
          <Link href="/" className="font-medium hover:text-violet-700 dark:hover:text-violet-300">
            Font Generators
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={categoryPath} className="font-medium hover:text-violet-700 dark:hover:text-violet-300">
            {categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 dark:text-slate-100">{page.title}</span>
        </nav>

        <header className={`text-center ${usesFontWorkspace ? 'mb-6 sm:mb-8' : ''}`}>
          <h1 className={usesFontWorkspace ? "text-[30px] font-semibold leading-tight tracking-tight text-slate-950 sm:text-[44px] dark:text-white" : "text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white"}>
            {page.title}
          </h1>
          {isThreeDGenerator && (
            <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
              Create 3D text online with customizable depth, colors, shadows and perspective. Design your letters and download a transparent PNG.
            </p>
          )}
          {isSanFrancisco && (
            <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
              Type your own text, compare SF Pro-style weights side by side, customize the artwork, and download PNG or SVG—without distributing Apple font files.
            </p>
          )}
        </header>

        {isNovemberArtwork ? (
          <NovemberArtworkBoundary key={slug} slug={slug} pageTitle={page.title} />
        ) : isKeywordTool ? (
          <LetterToolBoundary key={slug} slug={slug} pageTitle={page.title} config={config} navigationItems={generatorNavigationItems} />
        ) : discoveryArt || discoveryText ? (
          <DiscoveryToolBoundary key={page.slug} artwork={discoveryArt} slug={page.slug} pageTitle={page.title} config={config} navigationItems={generatorNavigationItems} />
        ) : octoberArt || octoberText ? (
          <OctoberToolBoundary key={page.slug} artwork={octoberArt} slug={page.slug} pageTitle={page.title} config={config} navigationItems={generatorNavigationItems} />
        ) : isPlatform ? (
          <PlatformTextGeneratorTool navigationItems={generatorNavigationItems} key={page.slug} slug={page.slug} config={config} pageTitle={page.title} />
        ) : isZalgo ? (
          <ZalgoGeneratorTool config={config} navigationItems={generatorNavigationItems} />
        ) : isDiscord ? (
          <DiscordGeneratorTool config={config} navigationItems={generatorNavigationItems} />
        ) : isThreeDGenerator ? (
          <ThreeDFontGeneratorTool key={page.slug} />
        ) : isAsciiGenerator ? (
          <AsciiGeneratorTool
            key={page.slug}
            pageTitle={page.title}
          />
        ) : isMinecraftGenerator ? (
          <MinecraftGeneratorTool key={page.slug} config={visualConfig} pageTitle={page.title} />
        ) : visualConfig ? (
          <>
            <VisualGeneratorTool
              key={`${page.slug}-visual`}
              config={visualConfig}
              pageTitle={page.title}
              initialText={slug === 'gta-font-generator' || slug === 'helvetica-font-generator' ? visualConfig.initialText : undefined}
              prominentPresets={page.slug === 'handwriting-font-generator'}
            />
            {isHybridGenerator && (page.slug === 'handwriting-font-generator' ? (
              <div className="mt-6"><FocusedTextGeneratorTool config={config} pageTitle="Handwriting Font Generator" handwriting /></div>
            ) : (
              <GeneratorTool
                key={`${page.slug}-copyable`}
                config={{ ...config, initialText: visualConfig.initialText }}
                pageTitle={`${page.title.replace(/\s+Generator$/i, '')} copyable text`}
                compactResults
                sectionId="copyable-styles"
                recommendedLabel="Copyable alternatives"
              />
            ))}
          </>
        ) : focusedTextSlugs.has(page.slug) ? (
          <FocusedTextGeneratorTool navigationItems={generatorNavigationItems} key={page.slug} config={config} pageTitle={page.title} />
        ) : (
          <GeneratorTool
            key={page.slug}
            config={config}
            pageTitle={page.title}
            compactResults
            workspaceMode
            enableResultLayout
            enableStyleSearch
            enablePopularFilters
            initialResultLimit={18}
            recommendedLabel="Recommended styles"
            generatorSearchItems={generatorNavigationItems}
          />
        )}

        {page.slug === 'handwriting-font-generator' && (
          <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
            Bundled font licenses: <a href="/licenses/caveat-OFL.txt" className="underline">Caveat OFL 1.1</a> · <a href="/licenses/patrick-hand-OFL.txt" className="underline">Patrick Hand OFL 1.1</a>
          </p>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            {isSanFrancisco ? <SanFranciscoContent /> : <section>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                About this generator
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                What is the {page.title}?
              </h2>
              <div className="mt-5 space-y-5 text-base leading-8 text-slate-700 dark:text-slate-300">
                {(specializedAbout ?? page.content.split('\n\n')).map((paragraph, index) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h3 key={index} className="pt-2 text-xl font-bold text-slate-950 dark:text-white">
                        {paragraph.replace(/\*\*/g, '')}
                      </h3>
                    );
                  }
                  return <p key={index}>{paragraph}</p>;
                })}
              </div>
            </section>}

            {supplement && (
              <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  Practical selection guide
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  {supplement.heading}
                </h2>
                <div className="mt-5 space-y-4 leading-8 text-slate-700 dark:text-slate-300">
                  {supplement.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {supplement.tips.map((tip) => (
                    <li
                      key={tip}
                      className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tip}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(page.howToUse || (isNovemberArtwork && page.workflowSteps)) && (
              <section className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  Simple workflow
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  {isThreeDGenerator ? 'How to Use the 3D Font Generator' : 'How to use this generator'}
                </h2>
                <ol className={`mt-5 grid gap-4 ${isThreeDGenerator || isSanFrancisco ? 'sm:grid-cols-2 xl:grid-cols-4' : 'sm:grid-cols-3'}`}>
                  {workflowSteps.map(([number, title, copy]) => (
                    <li key={number} className="rounded-2xl bg-white p-4 dark:bg-slate-950">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-sm font-black text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                        {number}
                      </span>
                      <h3 className="mt-3 font-bold text-slate-950 dark:text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{copy}</p>
                    </li>
                  ))}
                </ol>
                {(specializedHowTo ?? page.howToUse) && <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">{specializedHowTo ?? page.howToUse}</p>}
              </section>
            )}

            {!isSpecializedGenerator && <section className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                Live output examples
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                {page.title.replace(/\s+Generator$/i, '')} examples
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                These examples are produced by the same transformations used in the generator above.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {generatedExamples.map((example, index) => (
                  <article key={`${example.before}-${index}`} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Plain text</p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{example.before}</p>
                    <div className="my-4 h-px bg-slate-200 dark:bg-slate-800" />
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-300">
                        {example.note}
                      </p>
                    </div>
                    <p className="mt-2 break-words text-xl leading-8 text-slate-950 dark:text-white">{example.after}</p>
                  </article>
                ))}
              </div>
            </section>}

            <section className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                Common questions
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                Frequently asked questions
              </h2>
              <div className="mt-5 space-y-3">
                {(specializedFaq ?? page.faq).map((item, index) => (
                  <details open={index === 0} key={index} className="group rounded-2xl border border-slate-200 bg-white open:border-violet-300 dark:border-slate-800 dark:bg-slate-950 dark:open:border-violet-700">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-slate-900 dark:text-white">
                      {cleanFaqQuestion(item.q)}
                      <span aria-hidden="true" className="text-xl text-violet-600 transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="border-t border-slate-100 px-5 py-4 leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {relatedLinks.length > 0 && (
              <section className="mt-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  Choose by outcome
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  Compare related generators
                </h2>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  These tools serve adjacent intents or produce a different kind of output. Compare them when this page is close to—but not exactly—the result you need.
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {relatedLinks.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-violet-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-violet-700"
                    >
                      <h3 className="font-bold text-slate-950 dark:text-white">{item.title}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.description}</p>
                      <span className="mt-4 inline-flex text-sm font-bold text-violet-700 dark:text-violet-300">Open generator →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {additionalLinks.length > 0 && <nav aria-label="More related tools" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">{additionalLinks.map((item) => <Link key={item.slug} href={item.href} className="inline-flex min-h-11 items-center text-sm font-medium text-violet-700 underline dark:text-violet-300">{item.title} →</Link>)}</nav>}

            {(page.disclaimer || (!isSpecializedGenerator && page.fontNote)) && (
              <section className="mt-10 space-y-3" aria-label="Important notes">
                {page.disclaimer && (
                  <p className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                    {page.disclaimer}
                  </p>
                )}
                {!isSpecializedGenerator && page.fontNote && (
                  <p className="rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sm leading-7 text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-200">
                    {page.fontNote}
                  </p>
                )}
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="font-black text-slate-950 dark:text-white">Explore the directory</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Search by output type, theme, platform, or visual style when you want to compare the full collection.
              </p>
              <Link
                href={categoryPath}
                className="mt-4 inline-flex text-sm font-bold text-violet-700 hover:text-violet-900 dark:text-violet-300"
              >
                Browse all {categoryName.toLowerCase()} →
              </Link>
            </div>

            <div className="rounded-3xl bg-slate-950 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">{isSpecializedGenerator ? 'Export note' : 'Unicode note'}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {isAnimated
                  ? 'GIF repeats continuously. MP4 contains one silent cycle for playback or editing.'
                  : isThreeDGenerator
                  ? 'PNG export preserves the exact browser-rendered depth, color, outline, highlight, and shadow. Choose Transparent before downloading when you want to place the artwork over another design.'
                  : isMinecraftGenerator
                  ? 'PNG and faithful SVG both preserve the exact rendered canvas. Copy formatting-code text separately when the destination supports Minecraft § or & codes.'
                  : page.slug === 'halloween-font-generator'
                  ? 'PNG preserves the lettering and scene. Choose Transparent in Customize to export only the lettering effects, or use the Copyable text tab for bios and messages.'
                  : slug === stencilLetterSlug
                  ? 'Download a print PDF for A4 or US Letter, or save the current sheet as vector SVG or transparent PNG.'
                  : slug === 'wavy-text-generator'
                  ? 'PNG preserves transparent backgrounds. JPG uses white behind transparent artwork. The path guide is only shown in the editor.'
                  : isTitleArtwork || isNovemberArtwork
                  ? 'PNG preserves the current preview. With Transparent background enabled, you can place the lettering over your own image.'
                  : isSpecializedGenerator
                    ? 'PNG preserves the current rendered appearance. SVG keeps editable text, so its font can change when opened on a device without the same typeface.'
                  : 'Fancy text changes characters, not the installed font. That is why the result can be copied into many apps, but rendering may vary by device.'}
              </p>
              {!isSpecializedGenerator && <Link href="/guides/how-unicode-text-works-guide" className="mt-4 inline-flex text-sm font-bold text-white hover:text-violet-300">
                Learn how Unicode text works →
              </Link>}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
