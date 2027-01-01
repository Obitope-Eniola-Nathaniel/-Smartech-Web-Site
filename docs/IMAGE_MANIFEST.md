# Image Manifest

> What is published now is recorded in [ASSET_REGISTER.md](ASSET_REGISTER.md).

Every supplied file was opened and viewed. Originals stay untouched; web copies are generated into `public/`.

Status: **Use** = ready · **Confirm** = needs owner approval · **Reference** = not published.

## Brand

| File | Size | Content | Status |
|---|---|---|---|
| `SMARTTECHLICS_SERVICES_A4_Letterhead.pdf` | embedded 1055×1491 | Logo, colours, services, tagline | Best current logo source. Temporary crop only |
| `flyer.jpeg` | 1061×1866 | Christmas offer, Premium packages | Reference (seasonal) |
| `WhatsApp Image 2026-12-21 at 13.16.55.jpeg` | 763×1024 | Christmas offer, Gold packages | Reference (seasonal) |

## Photography and graphics in `image/`

| File | Content | Proposed use | Status |
|---|---|---|---|
| `solarpanel.jpg` | Installer working on a panel array | Services section on the homepage | Confirm licence |
| `solarpanel2.jpg` | Ground or flat-roof panel array | Business solutions; solar panels category | Confirm licence |
| `Solar Technician Installing Rooftop Panels.png` | AI-generated technician on a roof | Installation services, as illustration | Confirm |
| `Aurora Power Echo Series Solar Inverters.png` | AI-generated graphic. **Shows solar generators, not inverters.** Text and warranty badge baked in | Reference; crop of units only if approved | Confirm |
| `image.jpeg` | Aurora Echo Series promotional graphic | Solar generator product image | Confirm rights |
| `WhatsApp Image 2026-12-19 at 16.14.56.jpeg` | Screenshot of the same promotion, with a phone overlay button | Not used | Reference |
| `smarttech image.jpeg` | "Demonstration case" collage of inverters, batteries and arrays | Not used as is; request the original photos | Reference |

### Product photographs

| Files | Content | Category | Status |
|---|---|---|---|
| `14`, `18`, `21` | Black solar street lights; 21 includes the box | Street lights | Confirm; 18 is the cleanest |
| `16` | Four black street lights, handwritten labels | Street lights | Confirm; retake preferred |
| `9` (= `22`) | Three grey street lights | Street lights | Confirm |
| `10` (= `20`) | Two clear-lens street lamps | Street lights | Confirm whether solar |
| `17`, `15` | Supplier-branded street lamps; 15 at a trade stand | Street lights (electric or solar to be confirmed) | Confirm; crop or retake |
| `19` | Three solar floodlights | Floodlights | Confirm |
| `6` | Single floodlight | Floodlights | Confirm |
| `2` (= `12`), `13` | Supplier-branded floodlights | Floodlights (electric or solar to be confirmed) | Confirm |
| `1`, `8`, `11` | Switch and socket display boards (black, grey, white) | Electrical appliances | Confirm |
| `3`, `4`, `5` | Sockets with USB ports, colour options | Electrical appliances | Confirm |
| `7` | LED bulbs on a display | Electrical appliances | Confirm |

All are `.jpeg`. Wattage figures printed on lamps and boxes are not published as specifications. Text on the socket boards ("Guaranteed product") is cropped out.

## Video

`image/battery-image.mp4` — 9.9 s, 816×448, H.264, no audio, 1.3 MB.

It shows a handheld pan across a factory floor: stacked and assembling teal-and-white units resembling Aurora solar generators, with workers visible. The filename says "battery".

- **Proposed placement:** the solar generator product page, captioned neutrally (for example "Units on a production line"). Not the hero, not a company introduction.
- **Conditions:** the owner confirms what it shows, that it may be published, and that showing the workers is acceptable.
- **Delivery:** poster frame, native controls, no autoplay, `preload="none"`, short text description.
- **Homepage section 8** therefore launches as a company introduction in text and photograph, without video.

## Missing images (please supply)

| Priority | Image | Specification |
|---|---|---|
| 1 | Logo original | SVG, AI, CDR or transparent PNG of at least 2000 px; plus a version for dark backgrounds |
| 1 | Hero: house with rooftop solar | Landscape, at least 2400×1350, calm area on the left, Nigerian setting |
| 1 | Inverter, battery and solar panel product shots | Plain background, at least 1600×1600, one product per photo |
| 2 | Family at home in a well-lit room | 2000×1500 |
| 2 | Business in operation (shop or office) | 2000×1500 |
| 2 | Shop front, team and installers at work | Real photographs |
| 2 | Completed installations with client permission | Location (area only), date, system details |
| 3 | Solar appliances, power banks, EV chargers, solar generators | Plain background |

### Hero options

1. **Commission or take a real photograph** (best).
2. **Licensed stock photograph** of a home with rooftop panels.
3. **AI-generated illustration**, never presented as a company installation.
4. **Interim:** `solarpanel2.jpg` in the hero layout. It reads commercial rather than residential, and at 1000 px wide will look soft on large screens.

## Phase 1 re-inspection (1 January 2027)

All folders were checked again before building and before reporting. **No new files had arrived**: no prepared logo, residential hero, family photograph or product photography. The "Missing images" list above still stands.

Where each image is used now, what is temporary, and the exact subjects and ratios required are in [PHASE_1_REPORT.md](PHASE_1_REPORT.md). To swap an image, change its source in `scripts/prepare-images.mjs` and run `npm run images`, then rebuild. The logo is built by the second half of that script; replace that block when the prepared logo arrives, and update its alt text or crops as needed.

## Phase 2 use (1 January 2027)

No new images since the inverter and battery illustrations.

| Web copy | Source in `image/` | Used on | Permission or replacement |
|---|---|---|---|
| `items/sl-1`, `sl-2`, `sl-3`, `sl-4` | `18`, `21`, `14`, `9` | Street lights | Confirm stocked and solar |
| `items/fl-1`, `fl-2` | `6`, `19` | Floodlights | Confirm stocked |
| `items/el-1` to `el-7` | `3`, `4`, `5`, `1`, `8`, `11`, `7` | Electrical | Confirm stocked |
| `categories/inverters`, `lifestyle/equipment-room` | `Solar Battery Inverter Room.png` | Inverters, commercial solutions | AI illustration |
| `categories/batteries` | `Industrial Battery Storage Installation.png` | Batteries | AI illustration |
| `public/videos/` (not in git) | `battery-image.mp4` | Local preview only | Permission required |

Supplier-branded lamp photographs (`2`, `13`, `15`, `17`) and `10`, `16` are not used.
