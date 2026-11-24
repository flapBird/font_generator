import type { PageDefinition } from './data';

export const numberPage: PageDefinition = {
  slug: 'number-font-generator', title: 'Number Font Generator', icon: '①', category: 'styles',
  metaTitle: 'Number Font Generator — Copy and Paste Styled Digits',
  metaDescription: 'Style digits in a date, price or jersey number. Copy the whole result or pick a single digit from the 0–9 chart.',
  description: 'Convert digits to seven Unicode number styles while keeping your words, punctuation and leading zeros.',
  content: 'Enter a date, score or team number to compare seven sets of Unicode digits. Each original digit keeps its position, so an identifier like 007 still has three digits.\n\n**Number fonts to copy and paste**\n\nTry Team 23 for a roster label or 03/07 for a birthday. Copy a complete result, or open the digit chart to look up a single character. Keep ordinary digits in payment fields, formulas and other places that expect numeric input.',
  howToUse: 'The input accepts up to 1,000 UTF-16 units.',
  workflowSteps: [
    { title: 'Enter your numbers', text: 'Type digits alone or paste a label containing numbers.' },
    { title: 'Compare the shapes', text: 'Look at the circled digits for a roster or try small superscripts for a note.' },
    { title: 'Copy the result', text: 'Select a result card to copy the whole string. Paste it into your destination and check the glyphs.' },
  ],
  examples: [{ before: 'Team 23', after: 'Team ②③', note: 'Circled' }, { before: '007', after: '𝟘𝟘𝟟', note: 'Double-struck' }],
  faq: [
    { q: 'What happens to decimal points and leading zeros?', a: 'Each ASCII digit changes individually. Letters, punctuation, signs, spacing and emoji sequences keep their original text.' },
    { q: 'Why does my app reject a styled number?', a: 'These characters have different Unicode values from ASCII digits. Numeric fields can reject them, and some fonts lack the glyphs. Use plain digits in those fields.' },
    { q: 'Can I copy just one digit?', a: 'Open the 0–9 chart, choose a style, then select the digit to copy.' },
  ],
  relatedSlugs: ['letters-in-different-fonts', 'double-struck-font-generator', 'small-text-generator'],
};

export const animatedPage: PageDefinition = {
  slug: 'animated-font-generator', title: 'Animated Font Generator', icon: '▶', category: 'styles',
  metaTitle: 'Animated Font Generator — Download Text as GIF or MP4',
  metaDescription: 'Animate a short title with a glow, wave or typewriter effect. Set the loop duration and colors, preview it and download a GIF or silent MP4.',
  description: 'Turn a single line of text into a 640 × 240 looping GIF or silent MP4 clip with glow, wave or typewriter motion.',
  content: 'Make a moving title for a chat, a video intro or a stream announcement. Glow changes the light around the letters. Wave moves individual characters, while Typewriter reveals the line in reading order. The preview and downloads use the same animation frames.',
  howToUse: 'Keep this page open while the frames are encoded on your device.',
  workflowSteps: [
    { title: 'Write a title', text: 'Enter one line of up to 80 UTF-16 units. Short headlines leave more room for each letter.' },
    { title: 'Set the motion', text: 'Choose an effect, colors and loop duration. Pause the preview to inspect the lettering.' },
    { title: 'Save the animation', text: 'Choose GIF for a repeating image or MP4 for one silent cycle to place on a video timeline.' },
  ],
  examples: [],
  faq: [
    { q: 'Which format loops automatically?', a: 'The GIF includes an indefinite loop. The MP4 contains a single cycle. Repeat it in a video editor or enable looping in the player.' },
    { q: 'Can I paste animated letters into a profile name?', a: 'The motion is stored in the downloaded image or video. Use a field that accepts media uploads.' },
    { q: 'What size is the export?', a: 'Both formats are 640 × 240 pixels at 20 frames per second, with a solid background. Encoding runs locally.' },
  ],
  relatedSlugs: ['neon-font-generator', 'wavy-text-generator', 'glitter-font-generator'],
};

export const helveticaPage: PageDefinition = {
  slug: 'helvetica-font-generator', title: 'Helvetica Font Generator', icon: 'Hh', category: 'styles',
  metaTitle: 'Helvetica Font Generator — Preview and Export a Specimen',
  metaDescription: 'Compare Helvetica regular, bold and italic on your device. Check availability, adjust spacing and save a PNG or SVG specimen.',
  description: 'Preview device-installed Helvetica, compare weights and save a typeset specimen as PNG or SVG.',
  content: 'Use a short heading or label to compare regular, bold and italic Helvetica. Check the font availability indicator before saving a specimen. On devices without Helvetica, compare the labelled Arial alternative.',
  howToUse: 'PNG preserves the appearance you see on this device.',
  workflowSteps: [
    { title: 'Enter a specimen', text: 'Type a headline or label that includes the characters you want to compare.' },
    { title: 'Check the face', text: 'Choose a preset, read its availability indicator and adjust the lettering size and spacing.' },
    { title: 'Download the lettering', text: 'Choose PNG for an image or SVG for your design workflow.' },
  ],
  examples: [], faq: [
    { q: 'Where does Helvetica come from?', a: 'The renderer requests the font installed on your device. A missing family uses the browser fallback. The page does not distribute a Helvetica font file.' },
    { q: 'Which export preserves my specimen on another device?', a: 'PNG and faithful SVG preserve the rendered image. Editable SVG requests the font again on the receiving device.' },
  ],
  relatedSlugs: ['san-francisco-font-generator', 'times-new-roman-font-generator', 'impact-font-generator'],
};

export const gtaPage: PageDefinition = {
  slug: 'gta-font-generator', title: 'GTA Font Generator', icon: 'GT', category: 'fandom',
  metaTitle: 'GTA Font Generator — Make a Custom Fan Title',
  metaDescription: 'Design a GTA-inspired fan title with Liberty, Los Santos and Vice City presets. Customize the lettering and export your own PNG or SVG artwork.',
  description: 'Create unofficial Grand Theft Auto fan titles with three city-inspired presets and download PNG or SVG artwork.',
  content: 'Set your own crew name or video title in three original treatments. Liberty uses a monochrome outline, Los Santos pairs cream lettering with green shadows, and Vice City uses a sunset gradient. Try a manual line break to stack your title.',
  howToUse: 'Use short lines to keep a stacked title legible at thumbnail size.',
  workflowSteps: [
    { title: 'Name your crew', text: 'Enter a short title. Press Enter between words for a stacked layout.' },
    { title: 'Choose a city', text: 'Compare the Liberty, Los Santos and Vice City presets. Adjust the fill and outline on the canvas.' },
    { title: 'Save the title', text: 'Use PNG to share the finished graphic or faithful SVG to preserve the current appearance.' },
  ],
  examples: [], faq: [
    { q: 'Can I make GTA IV, V and VI fan titles here?', a: 'Use Liberty for a monochrome GTA IV-inspired graphic, Los Santos for a GTA V crew title or Vice City for a GTA VI-inspired sunset palette. All three are on this page.' },
    { q: 'Does this include the official logo or typeface?', a: 'The presets render your own words with open-source display lettering and original effects. No Rockstar font, logo artwork or game asset is included.' },
  ],
  relatedSlugs: ['fortnite-font-generator', 'minecraft-font-generator', 'mario-font-generator'],
};

export const novemberStylePages = [animatedPage, numberPage, helveticaPage];

export const relatedNovemberGenerators: Record<string, string[]> = {
  'neon-font-generator': [animatedPage.slug],
  'letters-in-different-fonts': [numberPage.slug],
  'times-new-roman-font-generator': [helveticaPage.slug],
  'mario-font-generator': [gtaPage.slug],
};
