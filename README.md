# Tufte for Marp

A [Marp](https://marp.app) theme based on [tufte-css](https://github.com/edwardtufte/tufte-css) and Edward Tufte's typographic principles.

ET Book font. Near-white (#fffff8) background. Near-black (#111) text. No decoration.

## Preview

Run `npm run example` to generate `examples/deck.html`, `examples/deck.pdf`, and `examples/deck.pptx` from the included demo deck.

## Quick start

A fresh deck folder with full theme support, including per-slide Mermaid light/dark theming, in three steps.

**1. Install in a new folder:**

```bash
mkdir pitch-deck && cd pitch-deck
npm init -y
npm install github:msradam/marp-tufte @marp-team/marp-cli mermaid
```

**2. Drop in `.marprc.js`:**

```js
const path = require('path');
const engine = require.resolve('marp-tufte');
const root = path.dirname(path.dirname(engine));
module.exports = {
  engine,
  themeSet: [path.join(root, 'themes')],
  html: true,
  allowLocalFiles: true,
};
```

**3. Write `deck.md`:**

````markdown
---
marp: true
theme: tufte
paginate: true
---

# Hello

---

```mermaid
flowchart LR
  A --> B --> C
```
````

Render:

```bash
npx marp --config .marprc.js deck.md -o deck.pdf
# or -o deck.html / deck.pptx
```

Per-slide Mermaid palette switching works out of the box because this package ships a custom Marp engine that re-themes each diagram based on the slide's class (`dark`, `invert`, etc.).

## Light install (theme only, no Mermaid theming)

If you don't want a `node_modules/` folder in your deck directory, save just the CSS to a central location:

```bash
mkdir -p ~/.marp/themes
curl -sL https://raw.githubusercontent.com/msradam/marp-tufte/main/themes/tufte.css      -o ~/.marp/themes/tufte.css
curl -sL https://raw.githubusercontent.com/msradam/marp-tufte/main/themes/tufte-dark.css -o ~/.marp/themes/tufte-dark.css
```

Render with the CSS directly:

```bash
marp --theme ~/.marp/themes/tufte.css deck.md -o deck.pdf
```

Mermaid blocks still render but with default colors instead of theme-aware ones. For full theming, use the Quick start above.

### VS Code live preview

Install [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode). Open your user settings JSON (`Cmd/Ctrl+Shift+P`, then `Preferences: Open User Settings (JSON)`) and add:

```json
{
  "markdown.marp.themes": [
    "/Users/YOU/.marp/themes/tufte.css",
    "/Users/YOU/.marp/themes/tufte-dark.css"
  ]
}
```

Replace `/Users/YOU` with the output of `echo "$HOME"`. Any `.md` with `marp: true` and `theme: tufte` in the front matter now previews with this theme. The VS Code extension uses its own engine and won't run the per-slide Mermaid theming, but it's ideal for writing and live preview. Use the Quick start CLI command for final exports.

## Per-slide variants

| Class            | Effect                                           |
| ---------------- | ------------------------------------------------ |
| `lead`           | Title slide, large roman h1 with hairline rule, italic subtitle |
| `split`          | Two-column grid                                  |
| `dark` / `invert`| Tufte's own dark palette (#151515 / #ddd)        |
| `light`          | Force light tokens inside a `tufte-dark` deck    |

## Mermaid diagrams

The bundled engine renders ` ```mermaid ` fences with a monochromatic near-black palette that matches the ink-on-paper aesthetic. Categorical colors, when needed, are muted earth tones. Dark slides flip to the dark palette automatically.

Use `.marprc.js` (included) or pass the engine directly:

```bash
marp --engine ./engine/index.js --html deck.md -o deck.html
```

## Customizing

```yaml
---
marp: true
theme: tufte
style: |
  section {
    --tufte-bg:      #faf8f0;
    --tufte-text:    #1a1a1a;
    --tufte-pad:     88px;
  }
---
```

### Tokens

| Token               | Purpose                              |
| ------------------- | ------------------------------------ |
| `--tufte-bg`        | Slide background                     |
| `--tufte-text`      | Primary text                         |
| `--tufte-secondary` | Secondary text, footer, page numbers |
| `--tufte-rule`      | Hairline rules and borders           |
| `--tufte-code-bg`   | Code block background                |
| `--tufte-highlight` | `<mark>` background                  |
| `--tufte-font`      | Serif font stack                     |
| `--tufte-mono`      | Monospace font stack                 |
| `--tufte-pad`       | Slide padding (default `72px`)       |

## Files

```
themes/
  tufte.css           # light theme (ET Book, #fffff8 background)
  tufte-dark.css      # dark theme (#151515 background)
fonts/
  et-book/            # ET Book font files (copied from tufte-css at build time)
engine/
  index.js            # custom Marp engine: Mermaid fence renderer + per-slide theming
mermaid/
  index.js            # monochromatic Mermaid palette
src/
  build.js            # generates themes/ and copies fonts/ from tufte-css package
examples/
  deck.md             # demo deck source
  deck.html           # rendered HTML
  deck.pdf            # rendered PDF
  deck.pptx           # rendered PowerPoint
```

## Disclaimer

This is a personal project based on [tufte-css](https://github.com/edwardtufte/tufte-css) by Dave Liepmann, which is itself inspired by Edward Tufte's book designs. Not affiliated with Edward Tufte or his publisher. ET Book was created by Dmitry Krasny, Bonnie Scranton, and Edward Tufte and is licensed under the MIT License.

Run `npm run build` after upgrading `tufte-css` to regenerate themes and refresh font files.

## Credits

Persona illustrations in `examples/img/` by [Victoruler](https://www.flaticon.com/authors/victoruler) on [Flaticon](https://www.flaticon.com/).

## License

MIT.
