---
marp: true
theme: tufte
paginate: true
math: katex
footer: 'Tufte for Marp'
---

<!-- _class: lead -->
<!-- _footer: '' -->
<!-- _paginate: false -->

# Tufte **for Marp**

## A Marp theme based on Edward Tufte's typographic principles

---

###### On typography

# What's in the box

- ET Book, the typeface of Tufte's books
- Near-white (#fffff8) and near-black (#111) — ink on paper
- Light and dark variants
- No decoration: no colored bars, no heavy borders
- The same restraint Tufte applies to charts

---

## Typography

The body uses ET Book roman. *Headings are set in italic* at decreasing weights. Inline `code` falls back to Lucida Console and Courier — intentionally unsexy, in the terminal tradition.

> Clutter and confusion are failures of design, not attributes of information.
>
> Edward Tufte

---

<!-- _class: split -->

## Two columns

Use `<!-- _class: split -->` for side-by-side content. Headings still span the full width.

- No colored rule or gutter
- Equal columns, 56px gap
- The text does the dividing

```python
def simplify(data):
    # remove chartjunk
    return data.drop(
        columns=['decoration']
    )
```

---

<!-- _class: dark -->

## Dark mode

Set `<!-- _class: dark -->` for the Tufte dark palette: #151515 background, #ddd text. The same values Tufte's own CSS ships for `prefers-color-scheme: dark`.

```ts
type Ink = 'dark' | 'light';

function render(ink: Ink): Page {
  return new Page({ background: ink });
}
```

---

## Data tables

Tables follow Tufte's rule: no vertical lines, minimal horizontal rules, data speaks for itself.

| Principle        | Chartjunk version      | Tufte version       |
| ---------------- | ---------------------- | ------------------- |
| Background       | Colored fills          | White or off-white  |
| Grid lines       | Bold, frequent         | None or hairlines   |
| Borders          | Heavy box              | Top and bottom only |
| Labels           | Legend box             | Direct labeling     |

---

## Customizing

Override the token vars with the `style:` directive:

```yaml
---
marp: true
theme: tufte
style: |
  section {
    --tufte-bg: #faf8f0;
    --tufte-text: #1a1a1a;
    --tufte-pad: 88px;
  }
---
```

---

## Math

Inline: $E = mc^2$. Display:

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

Tufte preferred small multiples over equations where possible, but when equations are needed, set them generously.

---

## Mermaid diagrams

Mermaid diagrams use a monochromatic near-black palette that matches the ink-on-paper aesthetic. Categorical colors are muted earth tones, not primaries.

```mermaid
flowchart LR
  A[Observation] --> B{Hypothesis}
  B --> C[Experiment]
  C --> D[Data]
  D --> E{Supports?}
  E -- Yes --> F[Publish]
  E -- No  --> B
```

---

<!-- _class: dark -->

## Mermaid on dark

```mermaid
sequenceDiagram
  participant R as Reader
  participant T as Text
  participant D as Data
  R->>T: reads
  T-->>R: meaning
  R->>D: questions
  D-->>R: evidence
  R->>T: revises understanding
```

---

## Three readers

![w:220](adam.png) ![w:220](antony.png) ![w:220](clista.png)

*Adam, Antony, and Clista.* Three readers we design for. Inline images sized via Marp's `![w:220]` directive.

---

![bg left:40%](clista.png)

## Clista

Senior researcher with a low tolerance for friction. The marginalia matter as much as the body text.

---

![bg right:45%](adam.png)

## Adam

Director of engineering. Reads source before documentation. Wants tools that get out of the way.

---

<!-- _class: lead -->
<!-- _paginate: false -->

# Thanks
