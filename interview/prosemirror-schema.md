# ProseMirror Schema Reference

## Document Structure

```
doc
 └─ card+
     ├─ (block)+                          # "blank" layout — content directly in card
     │   ├─ paragraph
     │   ├─ heading
     │   └─ ...
     │
     └─ cardLayoutItem{1,2}              # layouts with body/accent areas
         ├─ cardLayoutItem[itemId="body"]
         │   └─ (block)+
         └─ cardLayoutItem[itemId="accent"]
             └─ (block)+
```

The top-level `doc` contains one or more `card` nodes. Each card either holds block content directly (blank layout) or holds 1-2 `cardLayoutItem` children that partition content into body/accent regions.

---

## Node Types

### `doc`

| Property | Value |
|----------|-------|
| **Content** | `(block \| cardBlock)+` |
| **Top node** | `true` |

### `card`

The primary structural element — equivalent to a slide/section.

| Property | Value |
|----------|-------|
| **Name** | `card` |
| **Group** | `cardBlock` |
| **Content** | `(block \| cardBlock)+ \| cardLayoutItemGroup{1,2}` |
| **Isolating** | `true` |
| **Draggable** | `true` |
| **Selectable** | `false` |

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| `id` | `string` | `null` | Unique card identifier |
| `background` | `BackgroundOptions` | `{ type: "none" }` | Card backdrop styling |
| `container` | `ContainerOptions` | `{}` | Inner container styling |
| `cardSize` | `"default" \| "full"` | `"default"` | |
| `cardFormat` | `"auto" \| "16:9"` | `"16:9"` | Aspect ratio constraint — `16:9` locks to slide ratio, `auto` grows with content |
| `layout` | `CardLayout` | `"blank"` | One of: `blank`, `left`, `right`, `top`, `behind` |
| `layoutTemplateColumns` | `string \| null` | `null` | CSS grid-template-columns override |
| `layoutTemplateRows` | `string \| null` | `null` | CSS grid-template-rows override |
| `verticalAlign` | `"top" \| "center" \| "bottom" \| null` | `null` | |
| `fontScale` | `number \| null` | `null` | |
| `hidden` | `boolean \| null` | `false` | |
| `previewContent` | `string \| null` | `null` | |

### `cardLayoutItem`

A body or accent region within a card layout.

| Property | Value |
|----------|-------|
| **Name** | `cardLayoutItem` |
| **Group** | `cardLayoutItemGroup` |
| **Content** | `(block \| cardBlock)+` |
| **Isolating** | `true` |
| **Draggable** | `false` |
| **Selectable** | `false` |

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| `itemId` | `"body" \| "accent"` | `"body"` | Identifies this region's role |
| `background` | `BackgroundOptions \| null` | `null` | Region-level background (accent images go here) |

---

## Card Layouts

Each card has a `layout` attribute that determines how its content is arranged via CSS Grid.

| Layout | Grid Areas | Description |
|--------|-----------|-------------|
| **`blank`** | `"body"` | Single-column, body only. No accent area. 1 `cardLayoutItem` or direct block content. |
| **`left`** | `"accent body"` | Two columns — accent (37.5%) on the left, body (62.5%) on the right. Resizable. |
| **`right`** | `"body accent"` | Two columns — body (62.5%) on the left, accent (37.5%) on the right. Resizable. |
| **`top`** | `"accent" / "body"` | Two rows — accent on top (min 12em), body below. Resizable. |
| **`behind`** | Stacked `1/1` | Accent and body occupy the same grid cell. Body overlays accent with `z-index: 1`. Used for background images with text on top. |

For `left`, `right`, `top`, and `behind` layouts, the card contains exactly 2 `cardLayoutItem` children (one `body`, one `accent`). For `blank`, the card contains 1 `cardLayoutItem` (body only) or direct block content.

---

## Background & Container Styling

### `BackgroundOptions`

```typescript
{
  type: "none" | "color" | "gradient" | "image",
  source?: string,
  inside?: boolean,
  color?: { hex: string },
  image?: {
    src?: string,
    meta?: { width?: number, height?: number },
    backgroundPos?: { x: number, y: number },  // percentage 0-100
    id?: string
  },
  gradient?: {
    type?: "linear" | "radial",
    angle?: number,
    stops?: Array<{ color: string, position: number }>,
    css?: string
  },
  mask?: {
    effect?: "none" | "faded" | "frosted",
    color?: "black" | "white",
    intensity?: number  // 0-1
  }
}
```

### `ContainerOptions`

```typescript
{
  isDark?: boolean,                              // dark mode text
  effect?: "solid" | "frosted" | "faded" | "clear",
  width?: "sm" | "md" | "lg" | "full",
  background?: BackgroundOptions                 // inner container background
}
```

---

## Content Nodes (from StarterKit)

### Block Nodes

| Node | Notes |
|------|-------|
| `paragraph` | Default block |
| `heading` | Levels 1-6 |
| `bulletList` / `listItem` | Unordered lists |
| `orderedList` / `listItem` | Ordered lists |
| `codeBlock` | Fenced code |
| `blockquote` | Block quotes |
| `horizontalRule` | Thematic break |

### Inline Marks

| Mark | Notes |
|------|-------|
| `bold` | |
| `italic` | |
| `strike` | |
| `code` | Inline code |
| `link` | `rel="noopener noreferrer"`, opens in new tab |

---

## Example JSON

A minimal document with 2 cards — one blank, one with a left layout:

```json
{
  "type": "doc",
  "content": [
    {
      "type": "card",
      "attrs": {
        "id": "card-1",
        "background": { "type": "color", "color": { "hex": "#f7f7f7" } },
        "container": {},
        "cardSize": "default",
        "cardFormat": "16:9",
        "layout": "blank",
        "layoutTemplateColumns": null,
        "layoutTemplateRows": null,
        "verticalAlign": null,
        "fontScale": null,
        "hidden": false,
        "previewContent": null
      },
      "content": [
        {
          "type": "heading",
          "attrs": { "level": 1 },
          "content": [
            { "type": "text", "text": "Welcome" }
          ]
        },
        {
          "type": "paragraph",
          "content": [
            { "type": "text", "text": "This is a blank card with direct block content." }
          ]
        }
      ]
    },
    {
      "type": "card",
      "attrs": {
        "id": "card-2",
        "background": { "type": "none" },
        "container": { "effect": "frosted", "width": "md" },
        "cardSize": "default",
        "layout": "left",
        "layoutTemplateColumns": null,
        "layoutTemplateRows": null,
        "verticalAlign": "center",
        "fontScale": null,
        "hidden": false,
        "previewContent": null
      },
      "content": [
        {
          "type": "cardLayoutItem",
          "attrs": {
            "itemId": "accent",
            "background": {
              "type": "image",
              "image": { "src": "https://example.com/photo.jpg" }
            }
          },
          "content": [
            { "type": "paragraph" }
          ]
        },
        {
          "type": "cardLayoutItem",
          "attrs": {
            "itemId": "body",
            "background": null
          },
          "content": [
            {
              "type": "heading",
              "attrs": { "level": 2 },
              "content": [
                { "type": "text", "text": "Body Content" }
              ]
            },
            {
              "type": "paragraph",
              "content": [
                { "type": "text", "text": "Text in the body area of a left-layout card." }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```
