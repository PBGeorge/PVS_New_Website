# Design — "Access badge lifecycle"

Recorded from the built site (`index.html`, `style.css`, `script.js`), 2026-11-30.

## Pages
- `/` home: hero with the agent run (support ticket, invoice batch, new joiner), a compact Solutions teaser (Employee Lifecycle Automation card + links to the other solutions), services, process, about, CTA, contact form.
- `/solutions/`: every solution. Employee Lifecycle Automation as the featured card, the rest as a ruled list with "Ask about this" links. New solutions get a new `.sol` row.
- `/solutions/employee-lifecycle/`: the full Employee Lifecycle Automation page with its own Onboarding / Role change / Offboarding run.
- `/solutions/approvals/`: Approval Workflows. Same split hero with its own run (Leave / Expense / Purchase = blue / teal / gold), then the three products, the request trail, controls, platform fit, limits, delivery.
Header and footer are copied into each page. Links use root paths (`/style.css`, `/#contact`). `?service=<value>` on the home URL pre-selects that option in the contact form.

## Idea
Records being issued and updated by an agent (tickets, invoice batches, staff badges) are the signature object. The logo's three colours mark the three steps of a run and the three lifecycle stages, never decoration.

| Tone | Fill | Text on paper | Tint |
|---|---|---|---|
| Blue (Onboarding) | `#1b8dd1` | `#0b679f` | `#e8f2fa` |
| Teal (Role change) | `#1faf94` | `#0a7562` | `#e4f5f1` |
| Gold (Offboarding) | `#f2c14e` | `#7f5c0b` | `#fcf3da` |

## Neutrals
Paper `#f5f6f8` (page), card `#ffffff`, ink `#131a24` (text, primary buttons, CTA panel). Secondary text `#3d4655`, muted `#5f6878`. Hairlines are ink at 9% (`--line`) and 15% (`--line-2`). Revoked/error red `#9c3a2c` / `#a33a29`, used only for the revoked stamp and form errors.

## Type
Schibsted Grotesk 400/500/600 for everything. JetBrains Mono only for data: staff IDs, dates, system names, step numbers. Headings 600 with tracking -0.03 to -0.035em; body at 0. No eyebrow labels above headings, no gradient text, no uppercase tracked labels.

## Components
- **Agent run** (`<figure data-run="home|lifecycle">`): built by `script.js` from `RUNS`. Add a page's scenarios there.
- **Badge / record card**: card with a punched lanyard slot (staff badges only; `.badge--plain` for tickets and invoices), a coloured band in the state colour, a monogram photo tile, mono meta. Revoked = grayscale + a rotated "Access revoked" stamp.
- **Mini badge**: 52×70 lanyard badge, used as the lifecycle stage marker and fanned in the teaser card.
- **Approval slip** (`.mini-badge--slip`): the mini badge without a lanyard slot, with a tick in the tone ink. Marks the approval products, as the lanyard badge marks lifecycle stages.
- **Decision stamp**: the run's stamp. `Access revoked` greys the card (offboarding); any other stamp (`Approved`) lands in the tone ink as the last task completes (`stampAt: -1`). `stateStart` shows an interim state (`In review`) until then.
- **Request trail** (`.trail`): numbered nodes joined by a line; an optional stage (`.is-optional`) gets a dashed node and dashed connectors. Vertical below 980px.
- **Limits ladder** (`.ladder`): ruled rows, a limit on the left and what to build instead on the right.
- **Teaser card** (`.teaser`): whole-card link to a solution page.
- **Ruled lists** (`.sol`, `.svc`, `.pillars`): hairline-separated rows instead of card grids.
- **Flow chips**: white pills joined by drawn arrows; the active step (Agent, AI Builder) is an ink pill.
- **Buttons**: pill, 48px tall; `btn-ink` (primary), `btn-quiet` (outline), `btn-paper` (on ink). Press = scale 0.97 on `:active`.
- **Segmented control**: run tabs with a sliding white indicator.

## Layout
Max width 1200px, gutter `clamp(20px, 4vw, 40px)`, section spacing `clamp(96px, 12vw, 160px)`. Split sections (services, about, contact) use a sticky left heading. Radii: 28–32px panels, 18px badge, 12px inputs, pills for controls.

## Motion
One authored moment per page: the agent run (stage change, tasks ticking in sequence, revoke stamp). It pauses off-screen and stops auto-advancing once the visitor clicks a tab. One load entrance on the hero only. Easing `cubic-bezier(0.22, 1, 0.36, 1)`. `prefers-reduced-motion` shows completed states with no animation; `prefers-reduced-transparency` makes the header solid.
