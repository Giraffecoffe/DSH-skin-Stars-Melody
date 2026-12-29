# Compatibility contract

Runtime-checked on **DSH 0.4.0-rc.1** (profile `desktop`); automated tests run
on Node 24.22.3. The plugin declares `engines.dsh: "^0.4.0-rc.1"` and uses
only the `theme` and `slots` Client services. It has no Host services, no
network requests and no runtime dependencies. Versions 1.0.2–1.0.4 were
verified on DSH 0.3.0-rc.5.

## DSH 0.4.0-rc.1 compatibility check (1.0.5)

1.0.5 changes only the version requirement and package metadata; the theme
code (`client.js`, `index.js`) is byte-identical to 1.0.4. The runtime reports
`0.4.0-rc.1` through `Runtime.getVersion`. The upgrade guides packed with
that installation (`v0.4.0-alpha.1`–`v0.4.0-alpha.3`) were checked:

- `v0.4.0-alpha.2/conversation-scroll-marks`: not applicable. The theme sets
  none of `data-conversation-overscroll`, `data-conversation-scroll-anchor`
  or `data-conversation-composer-overlay`; it only selects the host's
  `[data-conversation-scroll]` element for styling.
- `v0.4.0-alpha.2/transcript-width-variables`: not applicable. The theme CSS
  contains neither `--dsh-chat-content-width` nor
  `--dsh-composer-card-max-width`.
- The remaining 0.4.0 items concern Host services, LLM types, agents, timer,
  workspace, forge, schedules and similar surfaces the plugin does not use.

Checked against the 0.4.0-rc.1 client bundles: `ThemeRuntime.overrideTokens`
and `register` still exist; both slots are available and were reported active
after re-enabling; all data attributes listed below and all 13 compiled class
names still occur in the client bundles. Host CSS changes in
`ConversationRoot.module.css` (initial resets of inherited width variables on
`.body`) and `HeroShell.module.css` (a `.workspaceMarks` wrapper with
`display: contents`, plus workspace width constraints) were reviewed; the
theme does not use those width variables or register workspace marks, and its
hero response rules remain valid.

Result of re-enabling on 0.4.0-rc.1: `plugin_manager set_bundle` for
`@local/dsh-skin-star-symphony` returned `application: applied`;
`list_plugins` shows `include:ui-skin-star-symphony` with `enabled: true` and
`fiberPhase: active`; `list_bundles` lists version 1.0.5 enabled with no
error. A real 0.4.0-rc.1 window screenshot confirms the active-conversation
theme renders in the running app; the blank-session hero and an actual
reading-toggle click were not visually rechecked in that window.

## Slots

| slot | use |
| --- | --- |
| `conversation.hero.brand.mark` | gold Honor of Kings emblem badge in the hero title |
| `conversation.input.left` | `star-symphony-reading-toggle` (order 30) — Immersive / Reading control |

Both are registered through `ctx.slots.inject(..., () => ctx.slots.register(...))`.

## Stable data attributes used

- Host: `[data-conversation-scroll]`, `[data-conversation-content]`,
  `[data-content-phase="hero"|"active"]`, `[data-chat-flow]`,
  `[data-step-process-content]`, `[data-composer-card]`, `[data-global-panel]`.
- Own attributes: `data-dsh-star-symphony` (theme active),
  `data-dsh-star-symphony-reading` (reading mode on),
  `data-star-symphony-mark`, `data-star-symphony-reading-toggle`,
  `data-star-symphony-reading-state`, and the label/track/thumb hooks.

## Compiled class names still required

These selectors have no stable data-* equivalent in DSH 0.4.0-rc.1 and are the
only compiled-name dependencies (all matched by substring; presence
re-checked in 0.4.0-rc.1 for 1.0.5):

| selector substring | what it styles |
| --- | --- |
| `_8tPydW_stack` | hero title stack (wrap, centring) |
| `_8tPydW_headline` | hero gradient headline + drop shadow |
| `_8tPydW_previewBadge` | keeps the preview badge out of the gradient text clip |
| `_8tPydW_fishHitbox` | hero mark hover rule (disabled under reduced motion) |
| `composerHero` | hero console flow (responsive top padding, no translate) |
| `heroWorkspaceRow` | hero workspace/preset row |
| `ktNy9a_bubble` | user message bubble |
| `kiGsTW_header` | conversation header rule |
| `kB3qhq_root`, `kB3qhq_newSession` | sidebar nebula + new-session button |
| `JoiKIa_selected` | golden selected-session spine |
| `JZLxKW_add` | composer add-attachment well |
| `_primary` | gold primary actions / star-core send button |

If a future DSH release renames these module prefixes, update the selectors
above; the data-* selectors and slot names are the preferred stable surface.

## Font size override

The skin opts into slightly larger DSH content typography by overriding
`--dsh-content-font-size` / `--dsh-code-font-size` / `--dsh-terminal-font-size`
with `!important` at the theme body scope (18px / 15px / 16px in 1.0.4–1.2.0 and
1.0.5; 16/13/14 in 1.0.3). The
host's derived heading, table, line-height and secondary typography variables
recompute from these values. This intentionally takes precedence over the
DSH Settings font-size value while the theme is enabled; it is removed with
the theme stylesheet on disable.

## Responsive hero approach

The 16:9 hero image is laid out at `background-size: 100% auto; top center`.
The eye line sits at roughly 68% of that image height, i.e. 38.25% of the
scrollport width. The hero console no longer uses a fixed pixel translation;
its scroll body gets `justify-content: flex-start` and
`padding-top: calc(39.4% + 4px)`, a percentage resolved against the
containing-block width (same width that sizes the image). All three rows then
flow in normal document order. The composer's old 32px centring foot is set
to zero in hero only.

The four-size measurement used a Chrome headless fixture built from the DSH
0.3.0-rc.5 hero DOM/flex rules (main sidebar 280 px, top bar 48 px, composer
152 px). It was not rebuilt for 0.4.0-rc.1 in 1.0.5, and it is not a
DSH-window screenshot; see `docs/ACCEPTANCE.md`.

## Both screens static (1.2.0)

1.2.0 removes every hero video/motion added in 1.0.6–1.0.9 and every
active-conversation motion attempt from 1.1.0–1.1.3. `client.js` is
byte-identical to 1.0.5: there are no `<video>` elements, `.mp4` data URIs
or hero/active media managers. The hero is the static
`artwork/cg-hero-eye-0019.webp` still (CG 00:19.7) and active chat is the
static `artwork/cg-active-0048.webp` still (CG 00:48.5) with the original
styling. Title, typography, layout, Immersive/Reading mode, reduced-motion
handling and the DSH compatibility rules are unchanged from 1.0.5. The
motion introduces no layout changes and no new DSH dependencies; the old
`hero-eye-open.mp4`, `hero-eye-loop.mp4`, `hero-eye-closed.webp` and
`active-star-core-loop.mp4` assets are removed.
