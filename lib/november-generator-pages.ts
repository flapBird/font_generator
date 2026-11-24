import type { PageDefinition } from './data';

export const numberPage: PageDefinition = {
  slug: 'number-font-generator', title: 'Number Font Generator', icon: '①', category: 'styles',
  metaTitle: 'Number Font Generator — Copy and Paste Styled Digits',
  metaDescription: 'Style digits in a date, price or jersey number. Copy the whole result or pick a single digit from the 0–9 chart.',
  description: 'Convert digits to seven Unicode number styles while keeping your words, punctuation and leading zeros.',
  content: [
    "Turn the digits in a date, price, race time or jersey number into copyable Unicode characters. Each digit is converted separately. For example, circled 10 becomes ①⓪, while the leading zeros in 007 become ⓪⓪⑦.",
    "**Number fonts to copy and paste**",
    "Try Team 23 for a roster label, 03/07 for a birthday, or $19.90 for a caption. Bold and double-struck digits stand out at normal size. Superscript and subscript sit above or below the baseline. A slash, decimal point or currency symbol keeps its original position in the string.",
    "Use the single-digit chart when you only need a character such as ₂ in H₂O. For a spreadsheet calculation, verification code or phone-number field, keep the original ASCII digits so the destination can read the value.",
  ].join('\n\n'),
  howToUse: "Input accepts up to 1,000 UTF-16 units. For comparison, each ordinary digit uses one unit. Some emoji use several.",
  workflowSteps: [
    { title: "Enter digits or a label", text: "Paste Team 007 in Numbers or mixed text. Check that the result keeps both zeros, the space and the word Team." },
    { title: "Compare the styles", text: "Read down the seven result cards. On a wide screen, switch between Grid and List to compare a long number." },
    { title: "Copy what you need", text: "Click a result or focus it and press Enter to copy the whole label. For one character, open Single-digit chart, select Digit style and click a digit." },
  ],
  examples: [{ before: 'Team 23', after: 'Team ②③', note: 'Circled' }, { before: '007', after: '𝟘𝟘𝟟', note: 'Double-struck' }],
  faq: [
    { q: "Will a date or price keep its formatting?", a: "Yes. Only standalone ASCII digits 0–9 change. In $19.90 the dollar sign and decimal point stay in place. Line breaks, other scripts and keycap emoji also remain intact." },
    { q: "Can I generate the single symbol ⑩ by typing 10?", a: "The circled style converts each digit separately, so 10 gives ①⓪. This preserves place value and leading zeros in longer strings." },
    { q: "Why does a number work in a bio but fail in a form?", a: "A bio may accept decorative Unicode, while a numeric form may require ASCII digits. A missing glyph can also appear as a box. Try another style for a caption or paste the original digits into a numeric field." },
    { q: "What if the Copy button cannot access my clipboard?", a: "The card presents the result in a selectable text field. Use the Copy command on your device. Typing and conversion take place in this browser." },
  ],
  relatedSlugs: ['letters-in-different-fonts', 'double-struck-font-generator', 'small-text-generator'],
};

export const animatedPage: PageDefinition = {
  slug: 'animated-font-generator', title: 'Animated Font Generator', icon: '▶', category: 'styles',
  metaTitle: 'Animated Font Generator — Download Text as GIF or MP4',
  metaDescription: 'Compare six animated lettering presets, customize the typeface and canvas, scrub the timeline and download a looping GIF or silent MP4.',
  description: 'Animate a title with six motion presets, five typefaces and banner, square or story canvases. Export a looping GIF or a silent MP4.',
  content: [
    "Turn a single line into moving lettering for a stream banner, chat image or video title. The motion presets show different treatments of the same task. Neon pulse varies a halo around the whole title. Tidal wave and Letter bounce move individual characters. Typewriter reveals the line, Echo trail draws moving copies and Light sweep passes a highlight across the lettering.",
    "**Choose a canvas for the destination**",
    "Banner gives a short headline room to stretch across a wide layout. Square suits a centered word or initials. Story leaves space above and below a short title in a vertical clip. The same frame renderer draws the preview and the download, including your chosen background.",
    "**Time the reveal**",
    "A one-second pulse feels quick. Try a three- or four-second cycle for a longer Typewriter title, then drag the timeline to see how much time the finished line spends on screen. Pausing gives you a frame to inspect while you change the typeface or colors.",
  ].join('\n\n'),
  howToUse: "The editor accepts one line of up to 80 UTF-16 units. Long titles shrink to fit. Shorten the wording if the letters look too small at the final size.",
  workflowSteps: [
    { title: "Start with a title and preset", text: "Replace the sample in Title text. Select a Motion preset to load its effect, typeface, colors and backdrop. Your wording stays in place." },
    { title: "Set the layout and timing", text: "Choose a Canvas and Cycle duration. Adjust Typeface, Type size, Backdrop, Ink and Background. Drag Preview frame to pause on an exact frame, then play to check the loop." },
    { title: "Export one cycle", text: "Check the dimensions below the presets. Download GIF for an image that repeats or Download MP4 for a silent clip. Keep the tab open until encoding finishes." },
  ],
  examples: [],
  faq: [
    { q: "How large is the downloaded animation?", a: "Banner is 640 × 240, Square is 480 × 480 and Story is 360 × 640 pixels. All run at 20 frames per second. A two-second cycle contains 40 frames." },
    { q: "Should I use GIF or MP4?", a: "GIF includes a repeat instruction and a limited color palette. Gradients can show bands. MP4 stores one silent H.264 cycle, suitable for a video editor. Duplicate the clip or enable looping in the player for a longer sequence." },
    { q: "Will pausing or scrubbing shorten the download?", a: "The timeline controls your view. Export always starts at the first frame and encodes the full selected cycle. A browser with reduced motion enabled starts with the preview paused." },
    { q: "Can I use a transparent background or paste the motion as text?", a: "Both media formats include the selected backdrop. Upload the downloaded file to a field that accepts images or video. A plain-text name or bio can only hold characters." },
    { q: "What happens to my title during export?", a: "Your browser renders and encodes the frames locally. Cancel stops the current export and keeps your settings available for another attempt." },
  ],
  relatedSlugs: ['neon-font-generator', 'wavy-text-generator', 'glitter-font-generator'],
};

export const helveticaPage: PageDefinition = {
  slug: 'helvetica-font-generator', title: 'Helvetica Font Generator', icon: 'Hh', category: 'styles',
  metaTitle: 'Helvetica Font Generator — Preview and Export a Specimen',
  metaDescription: 'Compare Helvetica regular, bold and italic on your device. Check availability, adjust spacing and save a PNG or SVG specimen.',
  description: 'Preview device-installed Helvetica, compare weights and save a typeset specimen as PNG or SVG.',
  content: [
    "Type a headline, shop sign or interface label to see how Helvetica renders on this device. Compare regular, bold and italic specimens with your own wording. The output is a rendered image or SVG document. Copying the original words into another app leaves the typeface up to that app.",
    "**Read the font availability result**",
    "The tool asks the browser for Helvetica and checks text measurements against generic families. Treat the indicator as a browser-level availability check. If Helvetica is missing, the stack tries Arial and then the browser’s default sans serif. Use the Arial Alternative preset to compare those faces explicitly.",
    "**Take a specimen to another device**",
    "Use the same text and spacing when comparing weights. Try a line like Gate 11 · Level 2 with letters, punctuation and numerals. For a design review, a PNG lets everyone see the rendering from your device. An editable SVG lets a designer revise the words in a compatible editor.",
  ].join('\n\n'),
  howToUse: "The input accepts up to 120 UTF-16 units. Press Enter to compare two lines on the same canvas.",
  workflowSteps: [
    { title: "Set a test phrase", text: "Enter your heading in Your text. Include the actual punctuation, digits and capitalization you plan to use." },
    { title: "Compare the face", text: "Select Helvetica Regular, Helvetica Bold or Helvetica Italic. Read the detection message and inspect the Typeface specimen, then adjust Font size and Letter spacing." },
    { title: "Choose the output", text: "Select a canvas format and enable Transparent background for an overlay. Download PNG for pixels, editable SVG for text or faithful SVG for the exact rendered appearance." },
  ],
  examples: [],
  faq: [
    { q: "Can I download or install Helvetica from this tool?", a: "The page requests a device-installed family. It exports your lettering as artwork and does not supply a font file." },
    { q: "Why might two devices show different specimens?", a: "Installed families, available weights, fallback glyphs and browser rendering vary. Even when the family is detected, a character outside its coverage can come from another font." },
    { q: "What is inside a faithful SVG?", a: "It embeds the rendered canvas image. Editable SVG stores text with a font-family request, so another device needs the same font to reproduce the specimen." },
    { q: "Can I keep the background transparent?", a: "Enable Transparent background before exporting. The checkerboard in the preview helps you inspect the edges. Text and export processing stay in your browser." },
  ],
  relatedSlugs: ['san-francisco-font-generator', 'times-new-roman-font-generator', 'impact-font-generator'],
};

export const gtaPage: PageDefinition = {
  slug: 'gta-font-generator', title: 'GTA Font Generator', icon: 'GT', category: 'fandom',
  metaTitle: 'GTA Font Generator — Make a Custom Fan Title',
  metaDescription: 'Design a GTA-inspired fan title with Liberty, Los Santos and Vice City presets. Customize the lettering and export your own PNG or SVG artwork.',
  description: 'Create unofficial Grand Theft Auto fan titles with three city-inspired presets and download PNG or SVG artwork.',
  content: [
    "Build an unofficial Grand Theft Auto-inspired crew graphic, stream heading or thumbnail using your own words. The three city presets share one workspace. Liberty Block uses heavy capitals with a dark border, Los Santos Crew pairs cream lettering with green shadows, and Vice City Sunset uses a warm gradient on a dark background.",
    "**Stack a crew title**",
    "For a two-line badge, type NIGHT, press Enter, then type SHIFT. Start with Liberty Block and inspect the gap between the lines. For a thumbnail, reduce the preview to its intended size and check whether the outline still separates the title from its surroundings.",
    "**Prepare artwork for an overlay**",
    "Choose a canvas format and turn on Transparent background to place the lettering over footage or a cover image. The PNG captures the current outlines, shadows and color treatment. Use faithful SVG when a layout requires an SVG container with that same rendered appearance.",
  ].join('\n\n'),
  howToUse: "Titles accept up to 120 UTF-16 units, including line breaks. Rendering and downloads run locally in the browser.",
  workflowSteps: [
    { title: "Build the title", text: "Enter a crew name or video heading in Your text. Press Enter where you want the next line to begin." },
    { title: "Style the lettering", text: "Choose Liberty Block, Los Santos Crew or Vice City Sunset. Adjust Font size, Letter spacing and Outline, then check the result at thumbnail size." },
    { title: "Download the artwork", text: "Choose Wide banner, Social post or Square. Enable Transparent background for an overlay and download PNG. Choose editable SVG if you need to edit the words later." },
  ],
  examples: [],
  faq: [
    { q: "Which preset suits GTA IV, V or VI fan art?", a: "Try Liberty Block for a GTA IV-inspired monochrome title, Los Santos Crew for a GTA V crew graphic and Vice City Sunset for a GTA VI-inspired palette. You can switch between them with the same wording." },
    { q: "Why is my title in capitals?", a: "Liberty Block and Vice City Sunset render uppercase letters. Los Santos Crew keeps your typed case. Switching presets preserves the original input." },
    { q: "Which fonts are used?", a: "The presets use locally hosted Anton and Oswald with original styling. The editor supplies no official Rockstar lettering, logos or game assets." },
    { q: "Can I paste the artwork into a game name?", a: "The download is a graphic for an image or design field. Game name fields typically expect text. Use the PNG as an overlay or upload it as an image where supported." },
    { q: "Why might an editable SVG look different in my editor?", a: "Editable SVG references the typeface by name, and effects can render differently in another app. Use PNG or faithful SVG when the delivered appearance must match the preview." },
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
