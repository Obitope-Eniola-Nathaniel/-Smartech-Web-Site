# Asset register

1 January 2027. The machine-readable register is `content/assets.json`; it decides what is built into the public site.
**"Approved" below means cleared for illustrative use. No photograph of the business's own work, staff or premises has been received (verified images: none).**

## Published
| Web image | Source file | Type | Notes |
|---|---|---|---|
| `hero/home`, `services/installation`, `categories/solar-panels` | Solar Technician Installing Rooftop Panels.png | AI illustration | Not company staff or work |
| `lifestyle/equipment-room`, `categories/inverters` | Solar Battery Inverter Room.png | AI illustration | Not a company installation or a specific model |
| `lifestyle/battery-room`, `categories/batteries` | Industrial Battery Storage Installation.png | AI illustration | Same |
| `brand/logo-mark.png`, `brand/share.jpg`, `src/app/icon.png` | Glossy Solar Home Energy Logo.png | Supplied logo | **Needs owner's written approval** |

## Held back (built only to `public/pending/`, never committed or deployed)
| Web image | Source | Type | Needed |
|---|---|---|---|
| `items/sl-1`…`sl-4`, `categories/street-lights` | 18, 21, 14, 9.jpeg | Supplier photos | Publication permission |
| `items/fl-1`, `fl-2`, `categories/floodlights` | 6, 19.jpeg | Supplier photos | Publication permission |
| `items/el-1`…`el-7`, `categories/electrical` | 3, 4, 5, 1, 8, 11, 7.jpeg | Supplier photos | Publication permission |
| `categories/solar-generators` | Aurora Power Echo graphic | AI, unconfirmed brand and warranty badge | Confirm the brand is sold, or replace |

## Not used on the site
| Source | Type | Position |
|---|---|---|
| solarpanel.jpg, solarpanel2.jpg | Unknown origin, look like stock | **Replaced.** Do not use without a licence |
| battery-image.mp4 | Factory video | Unapproved; not deployed |
| image.jpeg, smarttech image.jpeg, WhatsApp screenshot, 2, 10, 12, 13, 15–17, 20, 22.jpeg | Supplier and reference material | Unapproved |
| flyer.jpeg, WhatsApp Image 2026-12-21….jpeg | Price flyers | Internal; prices not approved |
| SMARTTECHLICS_SERVICES_A4_Letterhead.pdf | Client letterhead | Internal |

## To release an image
Record who gave permission and when, set its status to `approved` in `content/assets.json`, run `npm run images`, review, commit. For a pending AI or supplier image, keep an "illustrative" caption.

## Replacements wanted
Real photos of completed installations (with the customer's consent), the shop, the team, and each product actually sold.
