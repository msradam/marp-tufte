# Tufte for Marp

A [Marp](https://marp.app) theme based on [tufte-css](https://github.com/edwardtufte/tufte-css) and Edward Tufte's typographic principles.

ET Book font. Near-white (#fffff8) background. Near-black (#111) text. No decoration.

## Preview

Run `npm run example` to generate `examples/deck.html`, `examples/deck.pdf`, and `examples/deck.pptx` from the included demo deck.

## Quick start

1. Clone or download the repo.
2. Create a markdown file:

```markdown
---
marp: true
theme: tufte
paginate: true
---

<!-- _class: lead -->

# My **presentation**

---

## Slide two

- Point one
- Point two
```

3. Run Marp pointing at the theme:

```bash
marp --theme themes/tufte.css deck.md -o deck.html
```

For the dark variant:

```bash
marp --theme themes/tufte-dark.css deck.md -o deck.html
```

The ET Book font files are in `fonts/` and are referenced by relative path from the CSS. No network request needed.

## VS Code

Add to `.vscode/settings.json`:

```json
{
  "markdown.marp.themes": [
    "./themes/tufte.css",
    "./themes/tufte-dark.css"
  ]
}
```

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
