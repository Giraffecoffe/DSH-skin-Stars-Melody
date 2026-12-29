# Star's Melody acceptance report

Date: 2026-12-28 · Workspace: `/Users/dream/Desktop/dsh皮肤`
Current runtime: DSH 0.4.0-rc.1, profile `desktop` · Test runtime: Node 24.22.3

The 1.0.2–1.0.4 sections below are retained as recorded when DSH 0.3.0-rc.5
was installed. The 1.0.5 and 1.0.7–1.2.0 addenda record the compatibility
fix for the 0.4.0-rc.1 upgrade, the living-hero iterations, the active
conversation experiments and the final return to the two original static
screens. The 1.0.6 CSS/WebP motion attempt, the 1.0.7–1.0.9 hero videos,
the 1.1.0–1.1.2 active loops, the unreleased 1.1.3 hair + blink attempt and
the 1.1.3 static-active-only restore were never published; 1.2.0 removes
all video motion and restores the 1.0.5 implementation for both screens.
Earlier statements below about artwork authorization, permission, or an
owner confirmation are withdrawn and superseded by this notice: all
artwork is based on modified official Honor of Kings CG/wallpaper whose
copyright and other rights remain with Tencent, TiMi Studio Group, Honor
of Kings and/or their rights holders. The artwork is not MIT-licensed.
This is a non-commercial fan project for personal use and hobby sharing;
commercial use, sale, resale and paid distribution are prohibited. See
NOTICE.

## 1.2.0 addendum — both screens restored to the original static theme (2026-12-29)

**Why 1.2.0.** After 1.1.3 restored only the active conversation, the owner
said “恢复到最初的两个静态界面吧 动态看的太不自然了”. The remaining hero
video motion (3 s eye-opening wake + 5 s breathing loop) and every motion
experiment from 1.0.6–1.1.3 were removed. 1.2.0 is the last pure-static 1.0.5
theme with updated version metadata: `client.js` and
`test/star-symphony.test.mjs` are restored byte-for-byte from 1.0.5. The
hero is the static `artwork/cg-hero-eye-0019.webp` (CG 00:19.7) and active
chat is the static `artwork/cg-active-0048.webp` (CG 00:48.5). There are no
`<video>` elements, no `.mp4` data URIs, no `setupHeroWake()`/`HERO_LOOP` or
active-loop managers; the hero video assets (`hero-eye-open.mp4`,
`hero-eye-loop.mp4`, `hero-eye-closed.webp`) are removed from the local and
public sources and from the 1.2.0 archives (as is
`active-star-core-loop.mp4`). Title, typography (18/15/16 px), column width,
Immersive/Reading mode, reduced-motion rules and `engines.dsh: ^0.4.0-rc.1`
are unchanged from 1.0.5. The original theme has no CSS keyframe animations
either, so both screens are fully static (only interaction transitions such
as hover/menu remain). Versions 1.0.6–1.1.3 remain only as historical
packages in the workspace and were never published.

**Verification.** `node scripts/release.mjs prepare` / `check` pass with 7/7
tests (the motion tests from 1.0.7–1.1.3 were removed with the motion code).
`client.js` contains no `<video>`, `.mp4`, `HERO_VIDEO`, `HERO_LOOP`,
`setupHeroWake`, `ACTIVE_LOOP` or `setupActiveLoop` references and is
byte-identical to 1.0.5. ZIP/TGZ mirror their sources. The plugin manager
reports `@local/dsh-skin-star-symphony` 1.2.0 enabled with no error; a
read-only real-window check of the active conversation shows the static
00:48.5 star-core still. On 2026-12-29, at the owner's request, a new blank
conversation was opened in the real DSH 0.4.0-rc.1 window to capture the
listing preview: the hero rendered as the static CG 00:19.7 eye close-up
with no video, and the new conversation was left open with no message sent.
The listing previews are now **two separate real screenshots taken in the
default workspace** (not the dsh皮肤 workspace): `docs/preview.svg` (640×360
SVG embedding a 1280×720 WebP) is the main-content crop of a new
conversation in 默认工作区 showing the static CG 00:19.7 eye close-up; its
workspace row reads 默认工作区 and no other workspace name is shown.
`docs/preview-content.webp` (1280×814) is the real content page of a new
default-workspace conversation “你今天过得怎么样”: a simple greeting message
with a friendly reply and composer over the static 00:48.5 star-core
close-up. Both captures exclude the sidebar and top bar, and the unrelated
bottom-right overlay was masked with adjacent background; no theme UI was
altered. The content page keeps DSH's own generic context-injection/thinking
rows, which mention only the greeting and no other workspace or file path.
Earlier listing captures made in the dsh皮肤 workspace (hero + composite
preview, and the aborted “今晚，把星河唱给我听。” demo conversation) are
superseded and not used in the final listing previews. Raw evidence:
`verification/listing-1.2.0-default-workspace/` (`raw-hero.webp`,
`hero-1280x720.png`, `raw-content.webp`, `content-1280x814.png`), plus
`verification/listing-1.2.0-hero.png` and
`verification/listing-1.2.0-content.png` (contain the session UI; not
distributed). Reading-mode click remains covered by the packaged test only.
The English display title is **Star's Melody** (zh: 星之鸣奏); the
technical package name and ModuleLoader ID remain `dsh-skin-star-symphony`.
The distribution channels are GitHub (repository + Releases) and the DSH
plugin market (dsh-market, via the awesome-dsh-plugin catalog); there is no
npm publish. The GitHub Release is kept as a draft awaiting the project
owner's own Publish action. The artwork stays outside MIT and is not
licensed for commercial use, sale, resale or paid distribution.

## 1.1.3 addendum — active conversation restored to the original static still (2026-12-28)

**Why 1.1.3.** After the 1.1.2 hair/veil/head drift and the unreleased
“hair + eyelid blink” attempt, the owner said “太诡异了 还是恢复最初的样子吧
这一页”. The active conversation's motion experiments felt uncanny, so the
owner asked to restore that page. 1.1.3 therefore returns the active page
to its original state: the single static `artwork/cg-active-0048.webp` still
(CG 00:48.5) with the original cover crop, position and dark gradients. The
active loop asset, `setupActiveLoop()`, `ACTIVE_LOOP`, the active CSS block
and the 9th active test are removed. `client.js` and
`test/star-symphony.test.mjs` are restored byte-for-byte from the 1.0.9
package; the hero wake (3 s) and breathing loop (5 s, 60 fps), title,
typography (18/15/16 px), column width, reading mode, reduced-motion rules
and all other 1.0.9–1.1.2 changes to those areas remain.
`artwork/active-star-core-loop.mp4` is removed from the local and public
copies and from the 1.1.3 archives. Versions 1.1.0–1.1.2 were never
published individually; their ZIP/TGZ remain in the workspace only as
history.

**Verification (8/8).** `node --test test/star-symphony.test.mjs` passes its
8 tests (the 9th active-loop test was removed with the active feature).
`node scripts/release.mjs prepare` rebuilt `dsh-skin-star-symphony-1.1.3.zip`
and `release/dsh-skin-star-symphony-1.1.3.tgz`; `check` confirms both archives
mirror their sources and no network/dangerous APIs are present. `client.js`
contains no `ACTIVE_LOOP`, `setupActiveLoop` or `data-star-symphony-active`
references, while the hero manager (`setupHeroWake()`, `HERO_LOOP`, both hero
videos) is unchanged from 1.0.9. Plugin hot-reload reports
`@local/dsh-skin-star-symphony` 1.1.3 enabled with no error. A read-only
real-window check shows the active page back on the static 00:48.5 still:
in two frames captured about 1.8 s apart, the right-side hair region MAE is
only 2.47 (1.1.2 measured 31.06 there) and the top star field is 1.50; the
page, eyes, hair and halo are all visually static and no video layer is
present. Evidence: `verification/active-1.1.3-restored-live/active-113-live-a.webp`,
`active-113-live-b.webp` and `active-113-restored-pair.jpg` (contain the
session UI; not distributed with the package).
The hero was not retested here; its last real-window evidence is 1.0.8 and
its 1.0.9 loop was verified in the Chrome 1637×903 harness. Still unpublished
(npm/GitHub/market); artwork stays outside MIT.

## 1.1.2 addendum — static framing, real hair / veil drift and star-core halo (2026-12-28)

**Why 1.1.2.** After 1.1.1 the owner said “改回静态吧 然后尽量做点毛发和光晕”
and clarified “毛发要飘动的感觉 就像首页的那种”. The full-frame camera
push/brightness was not the desired motion. 1.1.2 keeps the chosen 00:48.5
framing and star core fixed and uses real CG character motion from the same
closed-eye shot for the hair, veil and head, with a breathing star-core halo.
The hero/video manager and CSS are unchanged; only the embedded active loop
data and version changed.

**Asset.** `artwork/active-star-core-loop.mp4` — muted H.264 High / yuv420p /
faststart, **1920×1080, 60 fps, 4.00 s, 240 frames, 1,892,234 bytes** (sha256
`9b274aed3e358fbcee8478bd5ffc21f8f7a60ce00630a553fdba2cd9a452608f`), no
audio. Source frames are the 1920×1080 CG frames at 48.50–49.40 s (eyes
remain closed; the eye-opening frames from ~49.6 s are not used). The 00:48.5
background is locked with a camera-stabilization estimate: SIFT matches are
restricted to background regions, partial-affine transforms are estimated
robustly, and constrained quadratic fits force identity at the start/end; each
source frame is warped to the 00:48.5 framing and the character's real
hair/veil/head motion is eased forward/back with
`e(t) = (1 − cos(2πt/4))/2` (48.50→49.40 at t=2 s, back at t=4 s). The
00:48.5 star core is composited from the base still over a feathered ellipse
at its base position, so it stays fixed while the character moves. A
procedural soft halo centred on the core is added with peak strength
`0.30·e(t)` (zero at the seam). There is no whole-frame digital zoom and no
global brightness pulse: mean frame brightness is ~66.8 at the start, 66.3
at peak, 66.7 near the end. Encoded-frame MAE vs the chosen still (640×360):
start 2.71, motion peak 30.56, near end 2.85. The 1.1.0 natural push-in and
1.1.1 1.10× zoom + 8% brightness loops were replaced. The loop frame sheet
is `verification/active-1.1.2-hair-glow-frames.jpg` (0 s base, 2 s peak
motion/halo, 4 s return).

**Client state.** Only `ACTIVE_LOOP` in `client.js` changed (now 7,258,343
bytes); `setupActiveLoop()`, CSS layering, `:has()` readiness switch,
reduced-motion gating, scroll-fixed placement, reading glass and all fallbacks
are unchanged from 1.1.0/1.1.1. Both manifests are 1.1.2; READMEs, NOTICE,
DETAIL, COMPATIBILITY and PUBLISHING were updated. Test #9 was renamed to
“active conversation layers a looping hair-and-glow clip while keeping the
00:48.5 still and reduced-motion fallback”; the suite is still 9 tests.

**Chrome harness verification with the real 1.1.2 client.js (1637×903).** The
same DSH-shaped active fixture and the real manager were re-run with the new
embedded data:

- The wrapper reached `.is-ready` at ~147 ms; `video.duration` was 4.00 s,
  `loop` true; the video was playing. The log recorded q3.5 then q0.0 at
  ~3,626→4,126 ms and playback continued. At the final sample currentTime was
  ~1.96 s.
- Setting `data-content-phase="other"` removed the wrapper/video; setting it
  back to `active` recreated the wrapper and restarted playback (t≈1.26 s).
- The 1.1.0/1.1.1 checks for scroll-fixed placement, reading glass, media
  error fallback, `stopActiveLoop()` and reduced-motion no-video still apply
  (unchanged manager/CSS); the suite passes 9/9.

**Automated tests (9/9).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.1.2 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero uses a real 3 s wake video plus a seamless loop, keeps the still, and is gated by reduced motion
✔ active conversation layers a looping hair-and-glow clip while keeping the 00:48.5 still and reduced-motion fallback
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Real DSH state.** After hot reload, `list_bundles` reports
`@local/dsh-skin-star-symphony` at **1.1.2**, enabled with no error. The
manager/CSS/layer were interactively live-tested in 1.1.0 (background moved;
stayed fixed while scrolling; reading toggle cycled immersive → reading →
immersive; access-mode menu opened/closed without changing settings). After
the 1.1.2 hot reload, a **read-only** live observation was made on
2026-12-28 with no clicks or keyboard input: two window captures ~1.9 s apart
show a clearly changed hair/veil region (right-side crop MAE 31.06 and 32.19)
while the top-centre star region changed only 3.49 and the framing, star core
and closed eyes stayed fixed. This matches the intended static-framing, real
hair/veil motion behaviour. Evidence:
`verification/active-1.1.2-live/active-112b-live-a.webp` and
`active-112b-live-b.webp`, plus the hair crop comparison
`active-112b-live-hair-pair.jpg` (they include live conversation content and
are not shipped). No UI state was changed in the 1.1.2 check.

**Limits.** The motion is not isolated hair matting: the loop uses the real
CG character motion at 48.5–49.4 s, so the head, hand and veil move as well as
the hair while the framing and star core stay fixed. Camera stabilization is
an affine approximation; residual background micro-motion is possible. The
frozen star core is a feathered base overlay, so the hand can move slightly
under it. The loop is a 4 s forward/back ease, not an indefinitely unique
motion. It remains 1080p60 decoding continuously while the active page is
mounted, paused on leave and skipped under reduced motion; battery/CPU cost
was not profiled. The real-window live checks are from 1.1.0; the current
viewport is 1637×903 and exhaustive popover checks remain as in 1.1.0. The
theme is still unpublished; artwork stays outside MIT.

## 1.1.1 addendum — visibly stronger active breathing (2026-12-28)

**Why 1.1.1.** After 1.1.0 the owner's feedback was “毫无感觉 再调调”: the
active background's natural push-in (5 s cycle, ±0.45 s source, no digital
push) was too subtle to notice behind the transcript. 1.1.1 keeps the same
chosen composition (00:48.5, eyes closed, star core in frame), the same
manager/CSS and every layout/reading rule. It only replaces `ACTIVE_LOOP`
with a stronger, faster loop.

**Asset.** `artwork/active-star-core-loop.mp4` — muted H.264 High / yuv420p /
faststart, **1920×1080, 60 fps, 4.00 s, 240 frames, 1,776,079 bytes** (sha256
`f1922ec6b3011840a2b7fa98a2f0eb7fa130cd17395405582ba85dc5204be560`), no
audio. For each frame, with `e(t) = (1 − cos(2πt/4))/2`:
`source = 48.50 − 0.45·e(t)`, digital zoom `1 + 0.10·e(t)` about (48 %,
46 %) of the frame, and brightness `1 + 0.08·e(t)`. Source frames are nearest
real 60 fps frames from 48.05–48.50 s; each is cropped, resized back to
1920×1080 (LANCZOS) and brightness-scaled. At t=0 and t=4 the frame is the
untouched 00:48.50 still at zoom 1 / brightness 1; at t=2 it is source 48.05 s
with 1.10× zoom and 1.08× brightness. Her eyes remain closed and the star
core stays in frame throughout. Encoded-frame MAE vs the still (640×360):
start 2.71, peak **40.94**, near end 2.69 (1.1.0 peak was 18.76); mean frame
brightness 66.8 at the start and 77.4 at the peak. The old 1.1.0 loop was
5.00 s / 300 frames / 1,718,636 bytes, natural push-in only. The new loop is
4 s, adds a 10 % digital push and 8 % light breath, and is the only shipped
runtime change; `client.js` only replaces the `ACTIVE_LOOP` data constant
(7,103,471 bytes). Managers, CSS, hero clips, the 00:48.5 base still, tests
and all fallbacks are unchanged. Version 1.1.1 appears in both manifests;
READMEs/NOTICE/DETAIL/COMPATIBILITY/PUBLISHING/locale were updated.
`verification/active-1.1.1-loop-frames.jpg` shows the 0 s / 1 s / 2 s /
3 s frames, where the star core visibly grows and brightens at the peak.

**Chrome harness verification with the real 1.1.1 client.js.** The same
1637×903 DSH-shaped harness was updated with the new client.js data and
re-run:

- The video was ready and `.is-ready` at ~176 ms; `video.duration` was
  **4.00 s** and `loop` true. In a 6 s run the log recorded q3.5 then q0.0
  at ~4,164 → 4,745 ms (loop wrap) and playback continued; at the final
  sample currentTime was ~1.02 s after the wrap and still playing.
- Setting `data-content-phase="other"` removed the wrapper, video and video
  background override (`wrap:false`, `bgNone:false`, `isolation:auto`); setting
  it back to `active` recreated `.is-ready` and restarted playback
  (currentTime ~1.06 s at the sample).
- The 1.1.0 checks for scroll-fixed layering, reading glass, media-error
  fallback, `stopActiveLoop()` and `--force-prefers-reduced-motion=reduce`
  exercise unchanged manager/CSS code and remain applicable; the 9 package
  tests still pass.
- 1.1.1 was not re-captured in the real DSH window; the manager/CSS/layer is
  identical to the live-tested 1.1.0 and only the embedded loop data changed.
  The 1.1.0 live evidence remains `verification/active-1.1.0-live/`.

**Automated tests (9/9).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.1.1 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero uses a real 3 s wake video plus a seamless loop, keeps the still, and is gated by reduced motion
✔ active conversation layers a looping breathing clip while keeping the 00:48.5 still and reduced-motion fallback
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Real DSH state.** After hot reload, `list_bundles` reports
`@local/dsh-skin-star-symphony` at **1.1.1**, enabled with no error. The
manager/CSS/layer were live-tested in 1.1.0: the active background visibly
moved across two captures, stayed fixed while scrolling, the reading toggle
cycled immersive → reading → immersive, and the access-mode menu opened and
closed without changing settings. 1.1.1 only replaces the active loop's
video data with the stronger 4 s loop above; this was verified in the Chrome
harness (playback, 4 s wrap, phase removal/replay) and by the 9/9 package
tests, but not re-captured in the real window. Evidence:
`verification/active-1.1.1-loop-frames.jpg`, and the 1.1.0 live captures in
`verification/active-1.1.0-live/` (not shipped).

**Limits.** The stronger breathing is produced by cropping/zooming and
scaling brightness of real CG frames; it is not new CG footage and still
never opens her eyes. It remains a 1080p60 loop that decodes continuously
while the active page is mounted, paused on leave and skipped under reduced
motion; battery/CPU cost was not profiled. The stronger motion may be
distracting while reading; it can be tuned down later. The real-window layer
checks are from 1.1.0 (same manager/CSS); only harness/tests cover 1.1.1's
data change. The live window is 1637×903; other viewports and exhaustive
popover checks remain as noted in 1.1.0. The theme is still unpublished; the
artwork stays outside MIT.

## 1.1.0 addendum — living active conversation background (2026-12-28)

**Why 1.1.0 and scope.** The owner asked for the active conversation's image
effect to feel alive like the hero. After seeing the two options, the owner
chose to **keep the 00:48.5 closed-eye star-core composition and add only a
continuous breathing loop** rather than the later eye-opening. 1.1.0 leaves
the hero, title, typography, column widths, composer, reading mode and all
fallbacks unchanged, and adds a separate background loop behind the active
transcript.

**Asset.** `artwork/active-star-core-loop.mp4` — muted H.264 High / yuv420p /
faststart, **1920×1080, 60 fps, 5.00 s, 300 frames, 1,718,636 bytes**, sha256
`257f1d8f9d4c2272081d343dc50ac93a5b2ff5db01855a6586bf7a98b59667b1`, no audio.
Built from the official CG's 48.05–48.50 s close-up with the cosine time map
`s(t) = 48.50 − 0.45·(1 − cos(2πt/5))/2`: at t=0 and t=5 the source is
00:48.50 (the chosen still), at t=2.5 it is 48.05. This is a slow push-in
toward a larger star core and closer face, then a return. Frames are nearest
real 60 fps source frames. The loop deliberately stops at 48.50 so the later
eye-opening (around 49.6 s) is never shown; throughout the loop her eyes are
closed and the star core stays in frame. Encoded-frame MAE vs
`cg-active-0048.webp` (640×360): start 2.69, push-in extreme 18.76, near end
2.77. The existing 2560×1440 still (194,438 bytes, sha256
`e9b37aa3224036e0ef5c26e10a98a5e5861c6fc60cd288a8a6d46946702d92a8`) is
untouched and remains the CSS base/fallback. The active loop, hero loop and
wake are all embedded in `client.js` as data URIs; no network request is made.

**CSS and manager.** `client.js` adds `ACTIVE_LOOP`,
`ACTIVE_VIDEO_ATTR` and `setupActiveLoop()` (called and stopped beside
`setupHeroWake()` in the theme effect). When motion is allowed it preloads
one hidden muted `<video loop>` inside `[data-star-symphony-active-preload]`.
A `MutationObserver` watches child lists and the `data-content-phase`,
`data-conversation-content` and `data-conversation-variant` attributes. It
selects the first connected, visible, main (`variant !== embedded`)
`[data-conversation-content][data-content-phase="active"]` that contains a
`[data-conversation-scroll]`. `start()` appends a plugin-owned
`<div data-star-symphony-active-video>` to that conversation body, moves the
video into it, seeks to 0 and calls play. Only after the video's `playing`
event fires does the wrapper get `.is-ready`. CSS under
`@media (prefers-reduced-motion: no-preference)`:
`:has(> [data-star-symphony-active-video].is-ready)` adds `isolation: isolate`
to the conversation body and `background: transparent` to its scroll body;
the wrapper is absolute `inset: 0; z-index: -1`, its video is `object-fit:
cover; object-position: 0% 20%` (the original cover crop), and its `::after`
reproduces the two original dark gradients. Since the wrapper is attached to
the non-scrolling conversation body, it stays fixed while the transcript
scrolls. Before `.is-ready`, and after leaving active, a media error, a
rejected play, a 6 s start watchdog or plugin disable, the wrapper is removed
and the original CSS still returns. Re-entering active restarts the loop.
Under `prefers-reduced-motion: reduce`, no video, wrapper or preload host is
created. Test #9 was added; version 1.1.0 appears in both manifests and
README/NOTICE/DETAIL/COMPATIBILITY/PUBLISHING/locale were updated.

**Chrome verification with the real 1.1.0 client.js code (1637×903).** A
temporary harness used the real theme CSS, real active manager and embedded
data URIs in a DSH-shaped active conversation (sidebar 280 px, header 48 px,
scrollable transcript, composer, `data-chat-flow`):

- Wrapper inserted almost immediately; the hidden first sample shows the base
  CSS background, then at ~103 ms the video was playing and `.is-ready` had
  appeared. The scroll body computed `background-image: none`,
  `background-color: rgba(0,0,0,0)`, and the conversation body computed
  `isolation: isolate`. The wrapper and host rects were identical at
  `x=280, y=48, 1357×855`; video computed `object-fit: cover`;
  `object-position: 0% 20%`.
- `video.duration` was 5.00 s and `loop` was true; currentTime advanced
  normally and wrapped from q4.5 to q0.0 at ~4.60→5.10 s; at 6.8 s it was
  still playing after the wrap.
- Scrolling: setting `scrollTop` to 460 reached 316 (the end of the
  transcript); the host and wrapper rects stayed at 280,48 / 1357×855 and the
  video kept playing. The wrapper is on the non-scrolling body, so the
  background remains fixed.
- Reading mode: adding the theme's reading attribute produced the
  `[data-chat-flow]::before` content with `rgba(4, 12, 30, 0.6)` and
  `blur(14px) saturate(1.1)`; the video remained playing (currentTime
  advancing) underneath the glass.
- Phase change: setting `data-content-phase="other"` removed the wrapper
  (`wrap:false`, no video, `bgImageNone:false`, `isolation:auto`); setting it
  back to `active` recreated the wrapper, `.is-ready` was true and playback
  restarted (t≈1.24 s at the sample).
- Media error: invalidating the video source removed the wrapper and video;
  the scroll body's active background returned and isolation returned to
  `auto`.
- `stopActiveLoop()` removed the wrapper, video and active preload host; the
  base background and `isolation:auto` returned.
- `--force-prefers-reduced-motion=reduce`: zero wrappers, videos or preload
  hosts; the active CSS still background was present and isolation stayed
  `auto`.

Screenshots of the fixture in both modes: `verification/active-1.1.0-fixture-immersive.png`
and `verification/active-1.1.0-fixture-reading.png` (synthetic harness text,
not DSH content). The active loop's frame sheet is
`verification/active-1.1.0-loop-frames.jpg`.

**Automated tests (9/9).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.1.0 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero uses a real 3 s wake video plus a seamless loop, keeps the still, and is gated by reduced motion
✔ active conversation layers a looping breathing clip while keeping the 00:48.5 still and reduced-motion fallback
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Real DSH state (DSH 0.4.0-rc.1).** After hot reload, `list_bundles` reports
`@local/dsh-skin-star-symphony` at **1.1.0**, enabled, with no error. The
theme's slot registrations and hero code were not changed in 1.1.0. A live
window check was performed with the user's handover on 2026-12-28:

- Two window captures taken about 1.9 s apart show the star core/face framing
  changing while the conversation and composer remain intact — the active
  video loop was visibly running (files `verification/active-1.1.0-live/active-live-a.webp`
  and `active-live-b.webp`).
- Scrolling the transcript upward moved the messages while the background
  stayed in place; scrolling back returned to the bottom
  (`active-live-before-scroll.webp`, `active-live-scrolled.webp`,
  `active-live-restored-bottom.webp`).
- The theme's reading toggle was switched from 沉浸 to 阅读 (glass visible;
  `active-live-reading.webp`) and back to 沉浸. The accessibility tree showed
  the toggle's value 0 → 1 → 0; the plugin was left in immersive mode.
- The composer's access-mode dropdown was opened while the loop was live and
  displayed above the conversation/composer; Escape closed it.
  `active-live-menu-open.webp` records the open state. The access mode was
  still 完全权限 after closing; no menu option was selected and no message was
  sent.
- These captures contain the live sidebar/conversation UI and are not shipped.
  The window was left on the same conversation, in immersive mode, at the
  bottom, with the menu closed.

**Limits.** The active loop is a one-sided push-in from the chosen 00:48.5
frame to 48.05 s and back; it keeps her eyes closed and never shows the
later eye-opening. It is 1080p60 and decodes continuously only while the
active page is mounted; paused on leaving, and skipped under reduced motion;
battery/CPU cost was not profiled. The fixed layer is attached directly to
DSH's React-managed conversation body (verified in the harness and live
window with scroll, reading toggle and access-mode menu); other unportaled
popovers were not exhaustively checked. The live window is 1637×903; the
four-viewport numbers remain from the earlier headless fixture and the
reading toggle was not previously live-tested before this run. The theme is
still unpublished (npm/GitHub/market); artwork stays outside MIT.

## 1.0.9 addendum — livelier breathing loop (2026-12-28)

**Why 1.0.9.** After 1.0.8 the owner's feedback was “动的频率小了点”: the
continuous loop was too slow/subtle. 1.0.9 keeps the 3 s wake, the unchanged
00:19.7 still and every manager/layout rule, and only replaces the embedded
ambient loop with a livelier one.

**Loop asset.** `artwork/hero-eye-loop.mp4` is now a muted H.264 High /
yuv420p / faststart clip at **1920×1080, 60 fps, 5.00 s, 300 frames,
1,272,538 bytes** (sha256
`5b379828a32cd28a84e2e887f451643162058a2741223181d3d6388e760c696d`), no
audio. It uses the same open-eye CG frames with the time map
`s(t) = 19.70 + 0.45·sin(2πt/5)`: the pull-back reaches source 20.15 s and
the push-in reaches 19.25 s. This is a **5 s cycle instead of 8 s**, a
**±0.45 s swing instead of ±0.38 s**, and **60 fps instead of 30 fps**. The
maximum source-time speed is 0.45·2π/5 ≈ 0.565 source-s/s versus 0.38·2π/8 ≈
0.298 source-s/s in 1.0.8 (≈1.9× faster), with ≈18 % more swing. Encoded-frame
MAE vs the still (640×360): start 2.34, pull-back extreme 12.14, rest 2.21,
push-in extreme 14.51 (1.0.8: start 2.31, extremes 10.83 / 13.15, rest 2.18).
The file is ~142 KB smaller than the 1.0.8 8 s loop (1,415,140 bytes) despite
the higher frame rate. Source frames up to 20.15 s were checked: the CG
transition into light beams begins around 20.17 s, so the loop stops at
20.15 s.

`hero-eye-open.mp4` (3 s wake, 2560×1440, 60 fps, 1,787,886 bytes, sha256
`4d07dd…`), `hero-eye-closed.webp`, the original 00:19.7 still
(`e585685b…`), and the manager/CSS code are unchanged. The only shipped code
change is the `HERO_LOOP` data constant in `client.js` (local file
4,725,085 bytes); both manifests move to 1.0.9 and the docs/locale/test
thresholds are updated. Tests still 8/8; test #8 continues to read both MP4s
and verify the real 3 s wake + loop + reduced-motion contract. The 1.0.8
ZIP/TGZ remain as history.

**Verification with the real 1.0.9 client.js.** The temporary Chrome harness
was rebuilt from the new `client.js` CSS + manager + data (1637×903):

- Wrapper and wake play as before; the loop fired `playing` and
  `.has-ambient` at ~3,279 ms (this run's page load was slightly slower than
  1.0.8's 3,090 ms). The loop's currentTime advanced normally; at ~8,279 ms
  it wrapped from 4.74 s to 0.00 s (one 5.00 s cycle) and kept playing. At
  10.8 s the loop was still playing at 2.42 s; the wake was ended/paused with
  computed opacity 0 and the loop had computed opacity 1.
- `--force-prefers-reduced-motion=reduce`: zero wrappers, videos or preload
  hosts; hero `::after` computed `content: none`, `animation: none`.
- The manager code is unchanged from 1.0.8, whose Chrome tests covered
  leaving/returning, error fallback for each clip, watchdogs and
  `stopHeroWake()` cleanup; the 8/8 package tests also pass.

**Automated tests (8/8).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.0.9 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero uses a real 3 s wake video plus a seamless loop, keeps the still, and is gated by reduced motion
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Real DSH state.** After hot reload, `list_bundles` reports
`@local/dsh-skin-star-symphony` at **1.0.9**, enabled, with no error (the
manager/CSS is the same 1.0.8 code that was live-tested). The 1.0.8 live
window verification remains the manager reference: 11 window captures over
~12.2 s showed closed → half-open → open, then open with slowly changing
framing; evidence `verification/hero-1.0.8-live-sheet.jpg` and
`verification/hero-1.0.8-live/`. **1.0.9 itself was not re-captured in the
live window**; only its loop data changed, and the loop's 5.00 s wrap was
measured in the Chrome harness above. The new loop frame sheet is
`verification/hero-1.0.9-loop-frames.jpg` (not a runtime screenshot). The
reading toggle was still not clicked in a real window.

**Limits.** The loop is still a retimed camera move from real CG frames
(19.25–20.15), not new footage; the eye remains open. It decodes 1920×1080 at
60 fps while the hero is open (wake 1440p60 once), paused on leaving/disable
and skipped under reduced motion; battery/CPU cost was not profiled. The
live-window evidence is 1.0.8 and CUA captures are ~1 s apart; 1.0.9 was
verified in Chrome and by the package tests only. The theme remains
unpublished (npm/GitHub/market); artwork stays outside MIT.

## 1.0.8 addendum — longer wake and continuous breathing loop (2026-12-28)

**Why 1.0.8.** After the 1.0.7 real-window check, the owner's feedback was
“有点短 而且像一次动画 有点奇怪”: the 1.7-second wake felt short and then
stopped, so it read as a one-off animation instead of a living hero. 1.0.8
keeps the unchanged 00:19.7 still and all layout/typography. It replaces the
1.7 s one-shot with a ~3.0 s wake that settles into a seamless 8.0 s
breathing loop for as long as the hero is open.

**Assets.** All under `artwork/`; the original `cg-hero-eye-0019.webp` is
unchanged (2560×1440, 107,334 bytes, sha256
`e585685befc78f38806b047929bd5d4b362109fd2704cdbf05259ad40bee3270`).

- `hero-eye-open.mp4` — muted H.264 High / yuv420p / faststart, 2560×1440,
  60 fps, 3.00 s, 180 frames, **1,787,886 bytes** (sha256
  `4d07dd19c6ed87fb812b97cae5c1f66da7a29f91ef26bb6f9a4a5e8f025f1170`).
  Built from the official CG 17.80–19.70 with nearest-source-frame
  retiming: 0.30 s hold on the closed eye (17.80), 2.40 s playback
  (~0.79×) through the opening, 0.30 s hold on the open eye (19.70). No
  audio. Encoded-frame close-up comparisons (640×360) against the still:
  first frame 18.22 mean absolute difference, last frame 2.31.
- `hero-eye-loop.mp4` — muted H.264 High / yuv420p / faststart, 1920×1080,
  30 fps, 8.00 s, 240 frames, **1,415,140 bytes** (sha256
  `6ea636fd577a9ae879b2601f371eda3f30f13354e04e79a87ca4b818304f39b0`).
  Built from the open-eye frames around the still with the sinusoidal time
  map `s(t) = 19.70 + 0.38·sin(2πt/8)` (source 19.32–20.08). It starts and
  ends at the 19.70 pose and the velocity matches at the seam, so the
  native `loop` attribute restarts without a cut. Encoded-frame close-up
  MAE vs the still: start 2.31, loop rest (t=4 s) 2.18, extremes 10.83 and
  13.15.
- `hero-eye-closed.webp` — 1600×900 first-frame poster of the wake,
  33,162 bytes (sha256
  `3184f31064a9c3f5ee35b557eb70f478311a6370df456dbd5e95a64e8738e741`).
- Frames are nearest real source frames rather than blended. A first attempt
  that cross-faded adjacent 60 fps frames ghosted the film grain and grew
  the files to ~6.4 MB (wake) and ~5.6 MB (loop); that version was discarded
  in favour of real frames with quiet duplicate holds.
- The 1.0.7 1.7 s wake (1,363,067 bytes) is replaced in the package; it
  survives only inside the historical 1.0.7 ZIP/TGZ. All three 1.0.8 media
  assets are embedded in `client.js` as data URIs (now 4,915,221 bytes);
  nothing is fetched over the network.

**Client change.** `HERO_LOOP` was added; `setupHeroWake()` now preloads two
hidden muted videos (wake with poster, ambient with native `loop`). On a
hero entry it inserts one wrapper containing both videos and plays the wake.
On the wake's `ended` it starts the ambient; when the ambient fires
`playing`, the wrapper gets `.has-ambient`, which crossfades 650 ms (wake
out, loop in) while the wrapper stays for the whole hero phase. Leaving the
hero or disabling stops both and removes the wrapper; re-entering replays
the wake. Error handling: a wake error or play rejection falls back to the
still immediately; a loop error before the handover lets the wake finish,
then fades the wrapper out (380 ms) to the still; ambient start has a 4 s
watchdog and the wake an 8 s watchdog. Under `prefers-reduced-motion:
reduce` no video, wrapper or preload host is created. Layout, typography,
tokens and slots are unchanged. Both manifests are 1.0.8; NOTICE, READMEs,
DETAIL, COMPATIBILITY and PUBLISHING were updated. Test #8 now checks both
embedded MP4s, the native loop attribute, the crossfade CSS, both
`state.wake.play()` / `state.loop.play()` calls and the reduced-motion gate.

**Browser verification with the actual client.js code.** A temporary Chrome
harness embedded the real CSS and real `setupHeroWake()` manager in a
DSH-shaped hero DOM at 1637×903 with the real 1.0.8 data URIs:

- Wrapper inserted at ~28 ms; wake playing at ~84 ms. Wake advanced through
  0.00 → 3.00 s and fired `ended`; the ambient fired `playing` and
  `.has-ambient` at ~3,090 ms (immediately after the wake's 3.00 s ended
  event). At 12.6 s the
  wake was ended/paused with computed opacity 0 and the ambient was still
  playing with computed opacity 1.
- The ambient loop ran past a full cycle: at ~11,089 ms its currentTime
  wrapped from 7.92 s to 0.00 s and kept playing (8.00 s loop).
- A synthetic phase switch active → hero: wrapper removed within ~20 ms
  (videos paused); wrapper reinserted within ~20 ms on re-entry, wake
  replayed from 0.00 to 3.00 s and handed back to the ambient at ~7.97 s.
- Ambient source invalidated at ~0.6 s: the wake still played to its end at
  ~3.09 s, then the wrapper faded out by ~3.47 s; no wrapper or video
  remained and the still was visible.
- Wake source invalidated at ~0.6 s: wrapper removed immediately (gone by
  the ~650 ms sample); the still remained.
- `--force-prefers-reduced-motion=reduce`: zero wrappers, videos or
  preload hosts; hero `::after` computed `content: none` and
  `animation: none`.
- `stopHeroWake()` at ~0.8 s: wrapper, both videos and preload host removed.

These are measurements of the actual manager code in a Chrome harness, not
frame timings from the DSH window. The 1.0.8 layout rules are unchanged from
1.0.7; no new four-size fixture was run.

**Real DSH state (DSH 0.4.0-rc.1).** After hot reload, `list_bundles` reports
`@local/dsh-skin-star-symphony` at **1.0.8**, enabled, with no error; both
`conversation.hero.brand.mark` and `conversation.input.left` (including
`star-symphony-reading-toggle`, order 30) are active. **Real-window check
(2026-12-28, temporary handover from the user):** clicking 新建会话 produced
11 consecutive CUA window captures over ~12.2 s. The first capture caught the
hero's base still before the wake layer was visible; subsequent captures
showed the closed eyelid, then a half-open eye, then the fully open eye, and
then the eye stayed open with slowly changing framing through the last
capture at ~12.2 s. There was no second closure and no stop on a still; the
opening was visibly longer than 1.0.7. The test then switched back to the
original conversation and the empty blank session disappeared. Evidence:
`verification/hero-1.0.8-live-sheet.jpg` and the captures under
`verification/hero-1.0.8-live/` (they show the live sidebar/session UI and
are not shipped). CUA returns roughly one window capture per second, so
these timestamps are coarse and cannot rule out a brief still→closed
transition at mount; the 28 ms wrapper insertion above is the millisecond
measurement. `hero-1.0.7-live-*` remains as the earlier 1.0.7 record.

**Automated tests (8/8).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.0.8 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero uses a real 3 s wake video plus a seamless loop, keeps the still, and is gated by reduced motion
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Limits.** The breathing clip is a retimed camera move built from the
official CG's open-eye frames (source 19.32–20.08), not new footage; it
never closes the eye again. It decodes 1920×1080 at 30 fps while the hero
is open (wake is 60 fps 2560×1440 once), stopped on leaving, disabling or
reduced motion; battery/CPU cost was not profiled. The wrapper is an extra
node inside DSH's React-managed scroll container, verified in the harness
and once in the live window at 1637×903; other viewports and the reading
toggle were not clicked in the live UI, and the four-size numbers remain
from the earlier headless fixture. Real-window captures are ~1 s apart. The
theme is still unpublished (npm/GitHub/market); artwork remains outside MIT.

## 1.0.7 addendum — living hero on real video (2026-12-28)

**Why 1.0.7 replaces 1.0.6.** 1.0.6 tried a CSS `::before` overlay with an
animated WebP. On the real DSH desktop it did not read as a smooth opening:
the hero went from dark to the fully open eye as a cut, like a PPT page
transition. That iteration was never published. 1.0.7 replaces it with real
video playback driven by media events rather than CSS animation timing.

**Assets.** Added `artwork/hero-eye-open.mp4` — H.264 High, yuv420p,
2560×1440, 60 fps, 1.70 s, 102 frames, 1,363,067 bytes, faststart, no audio;
encoded with libx264 CRF 20 from the official CG at 00:18.00–00:19.70 — and
`artwork/hero-eye-closed.webp` (1600×900 first-frame poster, 35,510 bytes).
Removed `artwork/hero-eye-open.webp` (the 1.0.6 animated WebP). The original
still `cg-hero-eye-0019.webp` is unchanged (sha256
`e585685befc78f38806b047929bd5d4b362109fd2704cdbf05259ad40bee3270`). The
last encoded video frame compared with that still gives a mean absolute
difference of 1.92 on a 640×360 comparison, so the end-of-clip fade meets an
almost identical still. No audio track; both data URIs are embedded in
`client.js` and nothing is fetched over the network.

**Client change.** The CSS `::before` layer, `--ss-hero-live` custom property
and `ss-eye-awake` keyframes are removed. `client.js` now has `HERO_VIDEO`,
`HERO_POSTER` and `setupHeroWake()`; the last is started inside the theme
effect and stopped on disable. When motion is allowed it creates and preloads
one hidden muted `<video>` (`playsinline`, `preload="auto"`, poster). A
`MutationObserver` watches child-list changes and the
`data-content-phase` / `data-conversation-content` attributes. On a hero
`[data-conversation-scroll]` it inserts
`<div data-star-symphony-hero-video><video …></div>` as the first child,
sets `currentTime` to 0 and calls `play()` (on `canplay` if needed). On
`ended` it adds `.is-leaving` and removes the layer after 380 ms to reveal
the unchanged still underneath. Play rejection, media error, an 8 s watchdog
and leaving the hero phase remove the layer immediately and leave the still.
Re-entering the hero replays; unrelated mutations do not restart the same
hero entry; `stopHeroWake()` removes wrappers, the preload host and the video
source. The absolutely positioned video layer and its fade overlay exist
only under `prefers-reduced-motion: no-preference`. Under
`prefers-reduced-motion: reduce`, no video, wrapper or preload host is
created; the existing star-air `::after`, headline sheen and emblem glow are
already gated by the same media query and also stay off. Typography
(18/15/16 px), layout, slots and the 113 tokens are unchanged. Local and
public manifests move to **1.0.7**; NOTICE, READMEs, DETAIL, COMPATIBILITY
and PUBLISHING are updated. The eighth test now covers the real video
manager, embedded MP4/poster, removal of the old animated WebP and the
reduced-motion gate.

**Browser verification using the actual client.js code.** A temporary
Chrome harness embedded the real CSS and the real `setupHeroWake()` code
extracted from `client.js` in a DSH-shaped hero DOM at 1637×903, with the
real MP4/poster data URIs, and logged DOM/media events:

- On load: wrapper inserted at ~27 ms after page init, video ready and
  playing at ~150 ms, currentTime advanced 0.0 → 1.7 s, `ended` at ~1.70 s,
  `.is-leaving` appeared, wrapper removed at ~1.8 s, revealing the static
  hero. The event log shows `playing` and frames advancing over the full
  clip, not a poster-to-open jump.
- After a synthetic `data-content-phase` switch active → hero at ~4.2 s:
  wrapper reappeared within ~20 ms, video replayed 0.0 → 1.7 s, ended and
  faded again.
- Error fallback: replacing the video source with invalid data while
  `currentTime` was 0.43 s removed the wrapper and video immediately; the
  base hero gradient/still remained. No wrapper/video remained in the page.
- `stopHeroWake()` at ~0.6 s removed wrapper, video and preload host.
- With Chrome `--force-prefers-reduced-motion=reduce`: zero wrappers,
  videos or preload hosts, and the hero `::after` pseudo-element computed to
  `content: none` / `animation: none`. No `ss-*` animations were reported.

These are harness measurements of the actual manager code, not a capture of
the running DSH window. The layout rules were not changed in 1.0.7 (the new
layer is absolutely positioned and not a flex item); the four-viewport
fixture from 1.0.6 therefore continues to apply.

**Automated tests (8/8).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.0.7 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
✔ hero waking uses a real embedded 60 fps video, keeps the still, and is gated by reduced motion
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Real DSH state.** After reloading, the bundle reports 1.0.7 enabled with no
`error`; `include:ui-skin-star-symphony` is active and both theme slots are
active. **Real-window video playback was verified in the DSH 0.4.0-rc.1
desktop window on 2026-12-28** after a temporary handover from the user:
clicking 新建会话 produced consecutive window screenshots showing the closed
eyelid (first poster/video frame), then a half-open eye, then the fully open
eye; the clip completed and the layer dissolved to the static hero. There was
no black-to-open cut. The empty session was then closed by selecting the
original conversation again, restoring the previous session. Evidence:
`verification/hero-1.0.7-live-opening-sheet.jpg` and the three live captures
`hero-1.0.7-live-closed.webp`, `hero-1.0.7-live-half.webp`,
`hero-1.0.7-live-open.webp` (they show the live conversation UI and are not
shipped). The reading toggle was still not clicked in a real window.

**Limits.** The wrapper is an extra child node inside the host's React-managed
scroll container, removed on completion, phase change and disable. Its
lifecycle was verified both with the actual manager code in Chrome (replay,
error fallback, watchdog, reduced-motion, cleanup) and in the real DSH hero
for the normal opening. It was checked only at the 1637×903 window; no
four-viewport real-window recheck was done. The H.264 High/yuv420p faststart
MP4 is decoded by the Electron libffmpeg bundled with this DSH (H264/AAC
symbols present); if it cannot play, the wrapper is removed and the static
still remains. The reading toggle still lacks a real-window click check.

## 1.0.5 addendum — DSH 0.4.0-rc.1 compatibility (2026-12-27)

**Symptom.** After DSH upgraded from 0.3.0-rc.5 to 0.4.0-rc.1 the theme no
longer appeared. `Runtime.getVersion` reported `0.4.0-rc.1`; the old
`engines.dsh: "^0.3.0-rc.5"` rejected that version, `list_plugins` had no
`include:ui-skin-star-symphony` entry and both theme slots were empty.
`plugin_manager set_plugin` returned `unknown-plugin` while the row was
refused.

**Change.** Local and public `package.json`: `version` 1.0.4 → **1.0.5** and
`engines.dsh` `^0.3.0-rc.5` → **`^0.4.0-rc.1`** (the running version copied
exactly, per `dsh-version`), plus an updated description. No theme source
changed: local `client.js` is byte-identical to the file in the 1.0.4 ZIP
(sha256 `4c1e150b1053a9f27025ec59f678d881efa83cd0e51b91e01ba8aa3bb6bc4081`)
and public `client.js` is byte-identical to the file in the 1.0.4 TGZ (sha256
`dc63ea19395d056413819117ca775f2d01e924bff172a2dd6a7aff32329ce685`). All
other code/asset files are unchanged from 1.0.4 (the only source-level diff
is `test/star-symphony.test.mjs`, which now asserts a valid semver version
shared by both manifests and `^0.4.0-rc.1` for both manifests; docs were
updated). Visuals, typography
(text 18 / code 15 / terminal 16px), layout and interaction are therefore
unchanged.

**Upgrade-guide review.** Read the `dsh-doc` upgrade guide, the references
`dsh-version` and `locate-docs`, and the guides packed with the running
0.4.0-rc.1 installation (`v0.4.0-alpha.1`–`v0.4.0-alpha.3`). The only two
0.4.0 guides touching UI styling are not applicable: the theme sets none of
the three scroll-mark attributes (`conversation-scroll-marks`) and its CSS
contains neither `--dsh-chat-content-width` nor
`--dsh-composer-card-max-width` (`transcript-width-variables`). The remaining
0.4.0 items concern Host services and APIs this presentation-only bundle does
not use.

**0.4.0-rc.1 surface checks.** `ThemeRuntime.overrideTokens` / `register`
still exist. Both slots are available; after re-enabling, the hero slot had
an active occupant and `conversation.input.left` listed `agent-preset` and
`star-symphony-reading-toggle` (order 30) as active. All 13 compiled class
names and all listed data attributes still occur in the 0.4.0-rc.1 client
bundles. Reviewed host CSS changes: `ConversationRoot.module.css` adds
initial resets of inherited width variables on `.body`; `HeroShell.module.css`
adds a `.workspaceMarks` wrapper (`display: contents`) and workspace width
constraints. The theme uses none of those width variables and registers no
workspace mark; its responsive hero rules remain valid.

**Re-enable on 0.4.0-rc.1.** `plugin_manager set_bundle` target
`@local/dsh-skin-star-symphony`, `enabled: true` → `application: applied`.
Fresh `list_plugins` result: `include:ui-skin-star-symphony`, module
`@local/dsh-skin-star-symphony`, `enabled: true`, `fiberPhase: "active"`.
Fresh `list_bundles` result: `@local/dsh-skin-star-symphony` version 1.0.5,
`enabled: true`, `installed: true`, `source:
"link:/Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony"`, no `error`.
After the row was active, `set_plugin` on `include:ui-skin-star-symphony` also
returned `application: applied`. This verifies loading and registration, not
visual appearance.

**Automated test output (1.0.5).**

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.0.5 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Artifacts.** Local ZIP `dsh-skin-star-symphony-1.0.5.zip` and public TGZ
`release/dsh-skin-star-symphony-1.0.5.tgz`; the 1.0.4 and older artifacts were
kept. Nothing was uploaded.

**Follow-up verification (2026-12-28).** A real DSH 0.4.0-rc.1 window
screenshot was captured and saved outside the package at
`verification/dsh-0.4.0-rc.1-theme-1.0.5-active.webp` (it shows the live
conversation, so it is not shipped). It confirms the theme is visibly applied
in the running app: the active conversation uses the 00:48.5 star-core CG
stage with Yuhuan on the right, the indigo starfield sidebar, the translucent
chat without a solid backplate, and the `沉浸` switch in the composer.
`Theme.listTokens` lists the theme's custom tokens. After re-enabling, and
again after the separate plugin upgrades below, both
`conversation.hero.brand.mark` and `conversation.input.left`
(`star-symphony-reading-toggle`, order 30) remained active, the theme bundle
remained enabled with no `error`, and the 7/7 test suite passed again.

Still not verified in a real 0.4.0-rc.1 window: the blank-session hero
rendering after the upgrade, an actual click of the reading toggle, and the
four-viewport fixture (theme CSS is unchanged; the fixture recorded below was
built from 0.3.0-rc.5 rules). The artwork remains based on official Honor of
Kings CG/wallpaper, is not MIT-licensed, and is not licensed for commercial
use or sale; see NOTICE.

**Separate plugins upgraded (2026-12-28, profile only).** Five other profile
bundles that still pinned 0.3.0-rc.5 and reported `incompatible-version` were
removed and reinstalled at 0.4.0-rc.1 through `plugin_manager`:
`@deepseek-ai/dsh-subagent-codex` (rows `include:subagent-codex` and
`include:tool-subagent-codex`; the `subagent_codex` tool is registered and
the bundled `codex-cli 0.153.4` runs), `@deepseek-ai/dsh-tencent-meeting`
(`tmeet v1.1.3`; `tencent-meeting` skill registered),
`@deepseek-ai/dsh-dingtalk` (`dws v1.0.71`; `dingtalk` skill),
`@deepseek-ai/dsh-wecom` (`wecom-cli 1.3.4`; `wecom` skill), and
`@deepseek-ai/dsh-feishu` (`lark-cli 1.0.100`; `feishu` skill). Fresh
`list_bundles` shows all five enabled, installed, with no `error`; fresh
`list_plugins` shows all six of their rows enabled with
`fiberPhase: "active"`. No version exemptions were granted, and
`cordis.patch.yml` / `cordis.yml` were unchanged by the upgrades. Account
sign-ins and external service calls were not exercised. Other active profile
bundles `@deepseek-ai/dsh-linear`, `@deepseek-ai/dsh-notion` and
`@deepseek-ai/dsh-tencent-docs` remain at 0.3.0-rc.5 but load without error on
0.4.0-rc.1, so they were left untouched. The theme code was not modified by
this follow-up.

**Release materials prepared (2026-12-28; nothing published).** After the
project owner chose to prepare publication without releasing yet, the NOTICE,
package READMEs and this report were prepared. Author-side release
tooling was added outside the package: `scripts/release.mjs` (check / prepare
/ guarded publish), with `release/PUBLISHING.md` describing first npm
publication, marketplace listing and later click-to-update releases. The
identity test now validates a shared semver version instead of hard-coding
1.0.5, so future version bumps do not require editing the test. The theme
source (`client.js` and `index.js`) is unchanged. No npm, GitHub or
marketplace upload was made; no `repository` / `homepage` URL exists yet.

## 1.0.4 addendum (2026-12-27)

A second typography step, at the user's request: content 16→18px, code
13→15px, terminal 14→16px, reading toggle 13→14px, hero workspace buttons
14→15px. No geometry, imagery or interaction rules changed. The test suite
was rerun and the four-viewport fixture was rerun against the 1.0.4 CSS with
identical clearance results (the fixture already used a 16px body; the
additional spacing is within the measured 36px minimum bottom margin — see
the 1.0.3/1.0.2 evidence below). `docs/ACCEPTANCE.md` remains the 1.0.2
evidence plus the 1.0.3 and 1.0.4 typing addenda.

## 1.0.3 addendum (2026-12-27)

Only typography changed: DSH content variables in the theme scope now read
16px / 13px / 14px (text / code / terminal; up from 14 / 11 / 13) and the
reading toggle plus hero workspace labels gain 1px. No geometry, imagery or
interaction rules were changed. The test suite was rerun after the bump
(see raw command below) and the four-viewport results below remain the same
because the fixture already rendered its body text at 16px; no hero geometry
rule changed. `docs/ACCEPTANCE.md` therefore keeps the 1.0.2 evidence below plus this
1.0.3 typing addendum.

## Changed files and why (1.0.2–1.0.4 history)

| File | Change |
| --- | --- |
| `package.json` (local) | 1.0.4; adds `license`, `engines.dsh`, `scripts.test`, `test` to files. Keeps `@local/dsh-skin-star-symphony` + `private: true`. |
| `client.js` (local) | 1.0.4: content 18px / code 15px / terminal 16px via theme-scoped font variables, custom labels +1px again. 1.0.3 (16/13/14) and 1.0.2: responsive hero flow; reading-mode CSS + toggle; reduced-motion; unchanged hero/active art. |
| `README.md` | 1.0.4 and 1.0.3 typography changelogs plus the 1.0.2 changelog, mode/response/testing notes, verification scope and compatibility dependencies. |
| `NOTICE` | Rewritten: duplicate CG entries removed; current/alternate assets distinguished; artwork remains non-MIT and redistribution permission is not claimed. |
| `docs/DETAIL.zh.md`, `docs/DETAIL.md` | Added the Immersive / Reading mode description. |
| `locale/zh.json`, `locale/en.json` | Mention the Immersive / Reading toggle in the plugin description. |
| `release/dsh-skin-star-symphony/*` (docs, tests, locale, NOTICE, client, package) | Synced public candidate; only package name, private flag, cordis row and ModuleLoader/SOURCE differ from the local package. |
| `docs/COMPATIBILITY.md` | New: stable data attributes, slots, compiled-class list, responsive method. |
| `docs/ACCEPTANCE.md` | This report. |
| `test/star-symphony.test.mjs` | New self-contained `node:test` suite (no jsdom, no external package). |
| `release/dsh-skin-star-symphony/package.json` | Public package name `dsh-skin-star-symphony`, not private, license/engines/test metadata. |
| `release/dsh-skin-star-symphony/cordis.patch.yml` | Row name changed to public package name. |
| `release/dsh-skin-star-symphony/client.js` | Built with public ModuleLoader id and token SOURCE `dsh-skin-star-symphony`. |
| `release/dsh-skin-star-symphony/README.md` | Public-facing README; explicitly says not listed; no “search in marketplace” claim. |
| `release/awesome-dsh-plugin-entry.yml` | Updated description; still needs `OWNER` replaced when a public repo exists. |
| `release/PUBLISHING.md` | Updated to 1.0.3; still a manual checklist. |
| `dsh-skin-star-symphony-1.0.4.zip` | New local 1.0.4 ZIP. |
| `release/dsh-skin-star-symphony-1.0.4.tgz` | New public 1.0.4 npm-format TGZ. |

Historical artifacts (`1.0.1.zip`, `1.0.0.zip`, release TGZs from earlier
versions) were not deleted. No remote upload, npm publish, GitHub repo or
marketplace PR was made. Artwork was not changed in this release.

## Automated test command and actual output (1.0.4, historical)

```
cd /Users/dream/Desktop/dsh皮肤/dsh-skin-star-symphony
/Users/dream/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node --test test/star-symphony.test.mjs

✔ local/public package, cordis row, ModuleLoader id and token SOURCE are unified
✔ 113 theme tokens, dark-only values and exact source
✔ apply registers hero slot and a real conversation.input.left mode toggle
✔ reading mode toggle updates the live body attribute and label, then cleans everything on disable
✔ 1.0.4 ZIP and TGZ exactly mirror their source directories (including tests)
✔ client and host entries contain no remote-request or dangerous dynamic execution APIs
✔ hero no longer uses a fixed 160px translation; responsive rules, reading mode and reduced motion are present
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

(Output above is abbreviated to the test summary; the exact raw run is saved
in the delivery transcript. Tests read ZIP/TGZ with Node's built-in `zlib`,
use a minimal fake DOM + hook runtime, and never use jsdom.)

## Four-viewport layout fixture (DSH 0.3.0-rc.5 rules, 1.0.2–1.0.4)

Headless Chrome; fixture loads the built theme CSS and mirrors the DSH
0.3.0-rc.5 hero DOM/flex rules. Assumptions: sidebar 280px, top bar 48px,
composer card 152px. **This is a fixture measurement, not a real DSH window
screenshot.**

| Viewport | scroll height | title top–bottom | workspace top–bottom | composer top–bottom | eye line | gap title–eye | bottom margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1280×720 | 672 | 446.0–480.0 | 492.0–524.0 | 532.0–684.0 | 429.7 | 16.3 | 36.0 |
| 1440×900 | 852 | 509.0–543.0 | 555.0–587.0 | 595.0–747.0 | 490.9 | 18.1 | 153.0 |
| 1920×1080 | 1032 | 698.2–732.2 | 744.2–776.2 | 784.2–936.2 | 674.5 | 23.7 | 144.0 |
| 1024×768 | 720 | 345.1–379.1 | 391.1–423.1 | 431.1–583.1 | 331.8 | 13.3 | 185.0 |

All four: no title/workspace/composer overlap; horizontal bounds inside the
scrollport; `scrollHeight === clientHeight` in the fixture (no vertical
overflow); all three rows are below the eye line.

### Computed CSS checks (headless Chrome, same built stylesheet)

- Immersive (default): `[data-chat-flow]::before` computed `content: none`,
  transparent background, no backdrop-filter.
- With `data-dsh-star-symphony-reading`: computed `content: ""`,
  `background-color: rgba(4, 12, 30, 0.6)`, `backdrop-filter: blur(14px) saturate(1.1)`.
- Without the reduced-motion preference: the primary button transition is
  `0.18s` and the brand mark is `0.26s`.
- Chrome with `--force-prefers-reduced-motion=reduce`: both transitions report
  `0s` (`transition: none !important`); the static CSS guard also sets
  `transform: none !important` for the mark and primary buttons, including
  hover selectors.

## Real DSH state (DSH 0.3.0-rc.5, 1.0.2–1.0.4)

- `plugin_manager set_plugin` on `include:ui-skin-star-symphony`: `application: applied`.
- After enabling: `Slots.listSubTree('conversation.hero.brand.mark')` shows one active occupant; `conversation.input.left` shows `agent-preset` and `star-symphony-reading-toggle` (order 30) active.
- After disabling: the `star-symphony-reading-toggle` occupant disappears; after re-enabling it returns active. This checks registration cleanup in the live Host.
- **No real DSH window screenshot was obtained. No real-window visual verification, and no real click of the reading toggle, was performed.** `docs/preview.svg` is a concept preview, not a screenshot. The toggle's DOM logic and full cleanup are verified by the included fake-DOM test only.

## Remaining risks

- **Artwork rights:** official CG frames, wallpaper, Honor of Kings marks and the modified artwork derived from them are not MIT-licensed. Copyright and other rights remain with Tencent, TiMi Studio Group, Honor of Kings and/or their rights holders. This is a non-commercial fan project for personal use and hobby sharing; commercial use, sale, resale and paid distribution are prohibited. The MIT license covers only code, documentation and configuration.
- **DSH internals:** styling depends on compiled class names and slots; these were re-checked on 0.4.0-rc.1 for 1.0.5 (`docs/COMPATIBILITY.md`), but future DSH builds can rename them and break the look or detach styling.
- **Unverified real UI:** the active-conversation theme and the 1.0.7 hero opening (closed → half-open → open → static) were verified in the real DSH 0.4.0-rc.1 window at 1637×903; the responsive numbers still come from the headless fixture, and the reading toggle has not been clicked in the real UI. A real-window toggle check is still desirable.
- **Reading contrast is simulated:** 0.60 glass + 14px blur gave ~5.56:1 minimum over the 00:48.5 frame in the pixel simulation on a 999px-wide layout; actual fonts, text zoom and future DSH rendering can differ.
- **Mode is in-memory:** after a reload/re-enable it returns to Immersive by design (no localStorage). If persistence is wanted, it needs a design decision and cleanup-aware storage.
- **Not listed:** public name availability was checked earlier (npm 404, GitHub exact-name search empty) but no repository, npm package or awesome-dsh-plugin PR exists.
- **Other profile plugins:** five old 0.3.0-rc.5 bundles observed in `list_bundles` still report `incompatible-version` on 0.4.0-rc.1; this release fixed only `@local/dsh-skin-star-symphony`.
