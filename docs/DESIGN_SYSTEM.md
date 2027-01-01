# Design System

## Direction

A quiet, architectural, photography-led corporate site. White space and alignment do the work. Navy anchors, orange marks the one action that matters on each screen.

## Colour

| Token | Value | Use |
|---|---|---|
| `blue-700` | `#08276D` | Links, value strip, headings accent |
| `navy-900` | `#061B38` | Hero panel, footer, dark text on orange |
| `orange-500` | `#FF8300` | Primary button fill only |
| `yellow-400` | `#FFC629` | Small accents on navy only |
| `green-700` | `#1A7A2C` | Success text and icons |
| `green-500` | `#219C38` | Large decorative accents only |
| `white` | `#FFFFFF` | Main background |
| `grey-50` | `#F5F7FA` | Alternate sections |
| `ink` | `#111827` | Body text |
| `muted` | `#556274` | Secondary text |
| `border` | `#E2E8F0` | Dividers |
| `control-border` | `#7C8798` | Form field borders |

### Changes to the proposed palette, for accessibility

| Pair | Contrast | Decision |
|---|---|---|
| White on orange | 2.47 : 1, fails | Orange buttons use **navy text** (6.96 : 1) |
| `#64748B` on `#F5F7FA` | 4.43 : 1, just fails | Secondary text darkened to `#556274` (5.78 : 1) |
| `#219C38` on white | 3.57 : 1, large text only | Darker green for text (5.43 : 1) |
| `#E2E8F0` on white | 1.23 : 1 | Fine for dividers, not for input borders |

Orange is never used as text on white.

## Typography

Manrope for headings (600, 700), Inter for body (400, 500, 600). Self-hosted via `next/font`, Latin subset.

| Style | Mobile / desktop | Line height |
|---|---|---|
| Display | 36 / 56 px | 1.1 |
| H2 | 28 / 38 px | 1.2 |
| H3 | 20 / 24 px | 1.3 |
| Body | 16 / 17 px | 1.65 |
| Small | 14 px | 1.5 |
| Eyebrow | 13 px, 600, uppercase, +0.08em | 1.4 |

Reading width is capped near 68 characters.

## Layout

- Spacing scale in 4 px steps; section padding 56 px mobile, 96 px desktop.
- Container 1200 px; gutters 20 / 32 px; 12-column grid on desktop.
- Radius: 4 px controls, 6 px cards. No pills.
- Depth from borders and background tone. One soft shadow, for menus only.
- Breakpoints: 640, 768, 1024, 1280.

## Components

| Component | Notes |
|---|---|
| Header | White, 64 / 76 px, thin bottom border, drawer on mobile |
| Buttons | Primary (orange, navy text), secondary (outline), text link. Minimum 44 px high |
| Hero | Full-width photograph with navy panel on the left; stacked on mobile |
| Value strip | `blue-700`, three items, 1.5 px line icons |
| Category card | 4:5 or 1:1 image on `grey-50`, name, one line, link. Border, no shadow |
| Editorial split | Image and text, alternating |
| FAQ | Native `details` / `summary` |
| Forms | Visible labels, inline errors tied to fields, never colour alone |
| Mobile contact bar | Call and WhatsApp, appears after the hero, never covers content or focus |

## Imagery

- Real photographs before illustrations. Consistent crops per context.
- No text baked into images. Flyers and supplier graphics are not used as page artwork.
- Illustrative images are never captioned as company people or work.

## Motion

Short fades and menu transitions of 150–200 ms only. All removed under `prefers-reduced-motion`.

## Logo

Use the original mark unchanged. Do not redraw it. Minimum 32 px high in the header, with clear space equal to the width of the plug. Beside the mark, the business name is set in type. A white or single-tone version for navy backgrounds should come from whoever designed the logo; until then the footer places the original on a white block.
