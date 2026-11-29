# SoilScope interface, Sarvam, and map revision

## Changes

- Migrated CropLens to Sarvam AI through `/api/chat`, using the server's `SARVAM_API_KEY` and the `sarvam-105b-conversations` model.
- Updated chatbot provider labels, onboarding descriptions, configuration names, and documentation. Removed the previous provider's frontend key and request code.
- Added a local Node server and a Vercel function so the same Sarvam handler works in both environments.
- Added labelled local-guide fallbacks and recoverable errors for missing configuration, throttling, empty replies, and timeouts.
- Replaced the map's single-CDN dependency with matching CSS/JS readiness, a backup CDN, a retry control, and tile-error feedback.
- Gave the map a definite layout box and refresh its dimensions after container resizing, sidebar transitions, and dashboard re-entry.
- Checked map click/drag handlers, retries, and reuse across page changes in the simulated application tests.

- Replaced the pulsing logo loader with layered terrain assembly, sprout growth, scanning lines, orbits, particles, and a contour background.
- Added Skip intro, Escape, reduced-motion behavior, focus restoration, and a startup timeout that also works offline.
- Moved the opening script before remote dependencies so its local animation can begin independently.
- Added an illustrated sign-in layout and a new dashboard hero using an original SVG landscape.
- Refreshed the sidebar, toolbar, map panel, cards, analysis tabs, crop matches, chat, market cards, account screen, dialogs, and mobile navigation.
- Standardised the existing typefaces across inline markup and generated components.
- Added chat prompts that fill the question field for review before sending.
- Added keyboard controls, focus indicators, navigation state, form labels, and theme-aware charts.

## Copy and naming audit

| Found | Result |
| --- | --- |
| Generic “AI-powered” introduction and instant-diagnosis promises | Replaced with direct descriptions of the available actions |
| Loader messages claiming to warm satellite feeds | Replaced with interface and workspace preparation messages |
| ICEX / Open-Meteo market-source label | Corrected to Agmarknet, Punjab |
| Static example readings in analysis cards and charts | Removed from the initial state; charts initialise from the current field |
| Modeled values presented without context | Added regional-estimate labels and source notes |
| Water-quality estimate labelled “Safe for Irrigation” | Replaced with a neutral estimate label |
| Random initial market figures and percentage changes | Cards use the seasonal model until live records arrive; ungrounded change badges removed |
| Generated price history and fixed market-share chart | Labelled seasonal model and illustrative crop mix |
| All accounts labelled “Premium User” | Replaced with a neutral account label in the built-in language dictionaries |
| Phone label used for email accounts | Changed to “Email or phone”; email accounts display the email identifier |
| Nearest reference city used as the selected location name | Selected addresses are retained; the reference city remains part of the model |
| README claimed 106 interface languages | Source language list contains 109 choices |
| Outdated chatbot provider references | Replaced with Sarvam AI and its server configuration |
| README repository placeholder, missing-file tree, and unsupported claims | Replaced with instructions for the supplied source |
| Duplicate language and account-toggle click handlers | Removed the duplicate handlers |
| NASA / ISRO naming | Preserved as requested |

Form hints such as “you@example.com” remain intentional input examples. The plan-preview notice remains because billing is not connected. The supplied PDF documents are retained without edits.

## Validation

- JavaScript syntax checked for all source files.
- Seven server tests cover Sarvam requests and responses, configuration, invalid input, upstream errors, and local routing.
- Map loader tests cover backup-CDN loading, waiting for CSS and JS, concurrent callers, caching, and retryable failures.
- Local asset references, HTML identifiers, page targets, and SVG structure checked.
- Opening behavior tested for normal startup, Skip, Escape, reduced motion, offline startup, missing assets, focus/inert release, and going offline after startup.
- Application startup and representative workspace actions checked in a simulated DOM with external network requests disabled.

Interactive browser rendering could not be checked in this session: the environment does not permit a local preview server, and the browser disallows file URLs. Real authentication, external API responses, live charts, and visual behavior across browsers require a normal local or deployed browser session.

The existing Firebase connection, other service integrations, and client-side membership controls are retained. CropLens now uses a server environment variable. No Sarvam key is bundled, no live Sarvam request was made during validation, and this revision does not add billing or server-enforced memberships.
