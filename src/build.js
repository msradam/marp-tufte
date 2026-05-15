'use strict';

const fs   = require('fs');
const path = require('path');

const tufteVersion = require('tufte-css/package.json').version;
const FONTS_SRC = path.resolve(__dirname, '..', 'node_modules', 'tufte-css', 'et-book');
const FONTS_DST = path.resolve(__dirname, '..', 'fonts', 'et-book');
const THEMES    = path.resolve(__dirname, '..', 'themes');

// Copy ET Book font files from tufte-css package into fonts/
function copyFonts() {
  fs.mkdirSync(FONTS_DST, { recursive: true });
  for (const variant of fs.readdirSync(FONTS_SRC)) {
    const src = path.join(FONTS_SRC, variant);
    const dst = path.join(FONTS_DST, variant);
    if (!fs.statSync(src).isDirectory()) continue;
    fs.mkdirSync(dst, { recursive: true });
    for (const file of fs.readdirSync(src)) {
      fs.copyFileSync(path.join(src, file), path.join(dst, file));
    }
  }
}

// ET Book @font-face declarations pointing to ../fonts/ relative to themes/
const FONT_FACES = `
@font-face {
  font-family: 'et-book';
  src: url('../fonts/et-book/et-book-roman-line-figures/et-book-roman-line-figures.woff') format('woff'),
       url('../fonts/et-book/et-book-roman-line-figures/et-book-roman-line-figures.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'et-book';
  src: url('../fonts/et-book/et-book-display-italic-old-style-figures/et-book-display-italic-old-style-figures.woff') format('woff'),
       url('../fonts/et-book/et-book-display-italic-old-style-figures/et-book-display-italic-old-style-figures.ttf') format('truetype');
  font-weight: normal;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: 'et-book';
  src: url('../fonts/et-book/et-book-bold-line-figures/et-book-bold-line-figures.woff') format('woff'),
       url('../fonts/et-book/et-book-bold-line-figures/et-book-bold-line-figures.ttf') format('truetype');
  font-weight: bold;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'et-book-roman-old-style';
  src: url('../fonts/et-book/et-book-roman-old-style-figures/et-book-roman-old-style-figures.woff') format('woff'),
       url('../fonts/et-book/et-book-roman-old-style-figures/et-book-roman-old-style-figures.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}`.trim();

const FONT_STACK   = `'et-book', Palatino, 'Palatino Linotype', 'Palatino LT STD', 'Book Antiqua', Georgia, serif`;
const FONT_MONO    = `'Lucida Console', Courier, monospace`;

// Tufte's canonical values
const LIGHT = {
  bg:         '#fffff8',
  text:       '#111',
  secondary:  '#555',
  rule:       '#ccc',
  codeBg:     '#f0f0ea',
  highlight:  '#ffffc8',
};

// Tufte's own dark-mode values (from tufte.css @media prefers-color-scheme)
const DARK = {
  bg:         '#151515',
  text:       '#ddd',
  secondary:  '#aaa',
  rule:       '#444',
  codeBg:     '#1e1e1e',
  highlight:  '#3a3a00',
};

const COMMON = `
/* Shared base styles */
section {
  --tufte-font:      ${FONT_STACK};
  --tufte-mono:      ${FONT_MONO};
  --tufte-pad:       72px;

  font-family: var(--tufte-font);
  font-size: 24px;
  line-height: 1.6;
  font-weight: 400;
  box-sizing: border-box;
  width: 1280px;
  height: 720px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  overflow: hidden;
}

h1 {
  font-weight: 400;
  font-size: 2.4em;
  line-height: 1.05;
  margin: 0 0 0.3em;
  letter-spacing: -0.01em;
}
h2 {
  font-weight: 400;
  font-style: italic;
  font-size: 1.6em;
  line-height: 1.15;
  margin: 0 0 0.4em;
}
h3 {
  font-weight: 400;
  font-style: italic;
  font-size: 1.25em;
  margin: 0 0 0.4em;
}
h4, h5, h6 {
  font-weight: 400;
  font-size: 0.85em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 0.3em;
}

p, ul, ol {
  font-size: 0.88em;
  line-height: 1.7;
  margin: 0 0 0.6em;
}
ul, ol { padding-left: 1.5em; }
li + li { margin-top: 0.2em; }
li > ul, li > ol { margin-top: 0.2em; margin-bottom: 0; }

strong { font-weight: bold; }
em     { font-style: italic; }

a { text-decoration: underline; text-underline-offset: 2px; }

blockquote {
  font-style: italic;
  margin: 0.5em 0 0.5em 1.5em;
  padding: 0;
  border: none;
}
blockquote p { margin: 0; font-size: inherit; }
blockquote footer {
  font-style: normal;
  font-size: 0.8em;
  margin-top: 0.3em;
}
blockquote footer::before { content: '\\2014\\00A0'; }

code {
  font-family: var(--tufte-mono);
  font-size: 0.8em;
  padding: 0.1em 0.3em;
  border-radius: 2px;
}
pre {
  border-radius: 2px;
  padding: 0.75em 1em;
  margin: 0.5em 0;
  overflow: hidden;
}
pre code {
  font-size: 0.75em;
  padding: 0;
  background: transparent;
  line-height: 1.5;
  white-space: pre;
}

table {
  border-collapse: collapse;
  width: 100%;
  font-size: 0.82em;
  margin: 0.5em 0;
  font-family: var(--tufte-font);
}
th {
  font-weight: bold;
  text-align: left;
  padding: 0.4em 0.75em;
  border-bottom: 1px solid;
}
td {
  padding: 0.35em 0.75em;
  border-bottom: 1px solid;
}

/* Images — Marp canonical embedding (inline, ![bg], ![bg left/right]) */
img {
  max-width: 100%;
  height: auto;
}
p img { display: inline-block; vertical-align: middle; }
p img + img { margin-left: 0.6em; }
figure { margin: 1em 0; }
figure img { display: block; }
figcaption {
  font-family: var(--tufte-font);
  font-style: italic;
  font-size: 0.78em;
  color: var(--tufte-secondary);
  margin-top: 0.5em;
  line-height: 1.4;
  max-width: 36em;
}

mark {
  padding: 0 0.15em;
  border-radius: 1px;
}

.mermaid {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0.5em 0;
}
.mermaid svg {
  max-width: 100%;
  height: auto;
  font-family: var(--tufte-font) !important;
}

header, footer {
  position: absolute;
  left: var(--tufte-pad);
  right: var(--tufte-pad);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-style: normal;
  padding: 0;
  height: auto;
  line-height: 1.4;
}
header { top: 22px; }
footer { bottom: 22px; }

section::after {
  position: absolute;
  right: var(--tufte-pad);
  bottom: 22px;
  left: auto;
  top: auto;
  width: auto;
  height: auto;
  padding: 0;
  font-family: var(--tufte-mono);
  font-size: 10px;
  letter-spacing: 0.04em;
}

/* lead: title slide */
section.lead {
  justify-content: center;
}
section.lead h1 {
  font-size: 3.2em;
  font-weight: 400;
  line-height: 1;
  max-width: 22ch;
  border-bottom: 1px solid;
  padding-bottom: 0.4em;
  margin-bottom: 0.5em;
}
section.lead h2 {
  font-size: 1.1em;
  font-style: italic;
  font-weight: 400;
}

/* split: two-column */
section.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr;
  column-gap: 56px;
}
section.split h1,
section.split h2,
section.split h3 { grid-column: 1 / -1; }
`.trim();

function buildLight() {
  return `/*!
 * @theme tufte
 * @auto-scaling true
 * @size 16:9 1280px 720px
 * @size 4:3 960px 720px
 *
 * Marp theme based on tufte-css and Edward Tufte's typographic principles.
 * ET Book font by Dmitry Krasny, Bonnie Scranton, and Edward Tufte.
 * Not affiliated with Edward Tufte.
 *
 * Generated from tufte-css@${tufteVersion}
 * Run \`npm run build\` to regenerate after updating tufte-css.
 */

${FONT_FACES}

section {
  --tufte-bg:        ${LIGHT.bg};
  --tufte-text:      ${LIGHT.text};
  --tufte-secondary: ${LIGHT.secondary};
  --tufte-rule:      ${LIGHT.rule};
  --tufte-code-bg:   ${LIGHT.codeBg};
  --tufte-highlight: ${LIGHT.highlight};

  background: var(--tufte-bg);
  color: var(--tufte-text);
  padding: var(--tufte-pad);
}

a { color: var(--tufte-text); }
h4, h5, h6 { color: var(--tufte-secondary); }

code {
  background: var(--tufte-code-bg);
  color: var(--tufte-text);
}
pre {
  background: var(--tufte-code-bg);
}

/* Syntax — muted, ink-like */
.hljs-keyword,
.hljs-selector-tag { color: #111; font-weight: bold; }
.hljs-string,
.hljs-attr         { color: #444; }
.hljs-comment,
.hljs-quote        { color: #777; font-style: italic; }
.hljs-number,
.hljs-literal      { color: #333; }
.hljs-title,
.hljs-function     { color: #222; font-style: italic; }
.hljs-deletion     { color: #b5312c; }
.hljs-addition     { color: #3a6a3a; }

th { border-color: ${LIGHT.text}; }
td { border-color: ${LIGHT.rule}; }

mark {
  background: ${LIGHT.highlight};
  color: ${LIGHT.text};
}

header, footer { color: ${LIGHT.secondary}; }
section::after  { color: ${LIGHT.secondary}; }

section.lead h1 { border-color: ${LIGHT.rule}; }

/* dark per-slide override */
section.dark,
section.invert {
  --tufte-bg:        ${DARK.bg};
  --tufte-text:      ${DARK.text};
  --tufte-secondary: ${DARK.secondary};
  --tufte-rule:      ${DARK.rule};
  --tufte-code-bg:   ${DARK.codeBg};
  --tufte-highlight: ${DARK.highlight};
  color-scheme: dark;
}

${COMMON}
`;
}

function buildDark() {
  return `/*!
 * @theme tufte-dark
 * @auto-scaling true
 * @size 16:9 1280px 720px
 * @size 4:3 960px 720px
 *
 * Marp theme based on tufte-css and Edward Tufte's typographic principles.
 * Dark variant — Tufte's own dark-mode palette.
 * ET Book font by Dmitry Krasny, Bonnie Scranton, and Edward Tufte.
 * Not affiliated with Edward Tufte.
 *
 * Generated from tufte-css@${tufteVersion}
 * Run \`npm run build\` to regenerate after updating tufte-css.
 */

${FONT_FACES}

section {
  --tufte-bg:        ${DARK.bg};
  --tufte-text:      ${DARK.text};
  --tufte-secondary: ${DARK.secondary};
  --tufte-rule:      ${DARK.rule};
  --tufte-code-bg:   ${DARK.codeBg};
  --tufte-highlight: ${DARK.highlight};

  background: var(--tufte-bg);
  color: var(--tufte-text);
  padding: var(--tufte-pad);
  color-scheme: dark;
}

a { color: var(--tufte-text); }
h4, h5, h6 { color: var(--tufte-secondary); }

code {
  background: var(--tufte-code-bg);
  color: var(--tufte-text);
}
pre {
  background: var(--tufte-code-bg);
}

.hljs-keyword,
.hljs-selector-tag { color: #ddd; font-weight: bold; }
.hljs-string,
.hljs-attr         { color: #bbb; }
.hljs-comment,
.hljs-quote        { color: #888; font-style: italic; }
.hljs-number,
.hljs-literal      { color: #ccc; }
.hljs-title,
.hljs-function     { color: #eee; font-style: italic; }
.hljs-deletion     { color: #e07070; }
.hljs-addition     { color: #70a870; }

th { border-color: ${DARK.text}; }
td { border-color: ${DARK.rule}; }

mark {
  background: ${DARK.highlight};
  color: ${DARK.text};
}

header, footer { color: ${DARK.secondary}; }
section::after  { color: ${DARK.secondary}; }

section.lead h1 { border-color: ${DARK.rule}; }

/* light per-slide override inside a dark deck */
section.light {
  --tufte-bg:        ${LIGHT.bg};
  --tufte-text:      ${LIGHT.text};
  --tufte-secondary: ${LIGHT.secondary};
  --tufte-rule:      ${LIGHT.rule};
  --tufte-code-bg:   ${LIGHT.codeBg};
  --tufte-highlight: ${LIGHT.highlight};
  color-scheme: light;
}

${COMMON}
`;
}

fs.mkdirSync(THEMES, { recursive: true });
copyFonts();
fs.writeFileSync(path.join(THEMES, 'tufte.css'), buildLight());
fs.writeFileSync(path.join(THEMES, 'tufte-dark.css'), buildDark());

console.log(`Generated themes/tufte.css and themes/tufte-dark.css from tufte-css@${tufteVersion}`);
console.log(`Copied ET Book fonts to fonts/et-book/`);
