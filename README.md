# كفاية بقى — video graphics

Remotion project for the overlay and cutaway graphics in the vertical video
"كفاية بقى", a rant against templated, hook-driven social content.

Five cues across 110 seconds. The speaker's argument is that production noise
crowds out substance, so the graphics stay out of the way. **Do not add more
cues.** If a cue feels like it needs decoration, it is wrong.

Everything here implements the approved handoff spec. Where this README says
"spec §N", it means that document.

---

## Quick start

```bash
npm install
npm run studio     # preview and scrub
npm run stills     # one PNG per cue, for the design review pass
```

Frame: 1080 × 1920, 30 fps, vertical 9:16, Egyptian Arabic, RTL.

---

## Compositions

Two output categories, rendered differently (spec §2).

| ID | Cue | In → Out | Type |
|---|---|---|---|
| `Overlay` | C6 | 0:40 → 0:49 | **Transparent**, composited over the speaker |
| `C2-TemplateGrid` | C2 | 0:08 → 0:13 | Opaque cutaway |
| `C5-ParodyList` | C5 | 0:29 → 0:35 | Opaque cutaway |
| `C9-ViewsVsValue` | C9 | 1:01 → 1:14 | Opaque cutaway |
| `C10-ValueBuried` | C10 | 1:19 → 1:30 | Opaque cutaway |

Inside every composition, frame 0 is the cue's in-point.

`Overlay` runs a half-second longer than 0:40–0:49 so its 0.4s fade-out — which
the spec places *at* 0:49 — finishes inside the file instead of being clipped.
Placement in CapCut is unchanged: drop it at 0:40.

---

## Rendering

```bash
npm run render:overlay     # transparent ProRes 4444 → out/overlay.mov
npm run render:cutaways    # the four cutaways as H.264 → out/
npm run render:all
```

The overlay render is the one with a wrong-by-default failure mode:

```
remotion render --image-format=png --pixel-format=yuva444p10le \
  --codec=prores --prores-profile=4444 Overlay out/overlay.mov
```

`--image-format=png` and `yuva444p10le` are both required for alpha. Every
render script also passes `--muted`: Remotion otherwise writes a silent audio
track into each clip, and the graphics layers must not carry audio — the
speaker's voice lives on the footage track underneath.

Before
rendering, open `Overlay` in Studio and toggle the checkerboard — if you see a
solid background, something in the tree gained a fill and the render will be
opaque.

If CapCut refuses ProRes 4444, `npm run render:overlay-webm` is the documented
fallback (VP9 / WebM, `yuva420p`, single local pass).

---

## Assembly

Two ways to get to the finished video. They produce the same thing — CapCut is
easier to eyeball, the script is repeatable and survives a re-render of any
single cue.

### Headless, in one command

```bash
npm run render:all
npm run assemble -- path/to/footage.mp4        # → out/final.mp4
```

`scripts/assemble.mjs` lays the four cutaways over the footage at their
in-points, composites the transparent overlay at 0:40, applies the 0:50–0:57
desaturation, and copies the audio across untouched. It prefers
`out/overlay.mov` and falls back to `out/overlay.webm`.

Needs a full `ffmpeg` on PATH — the build bundled with Remotion is stripped
down and has no `overlay` or `hue` filter.

The placement table at the top of that file must stay in step with
`src/cues.ts`: `cues.ts` decides what gets rendered, `assemble.mjs` decides
where it lands.

### By hand, in CapCut

1. Import `out/overlay.mov` → top layer, position at **0:40**.
2. Import each cutaway → layer above the footage at its in-point. Audio stays
   on the original footage track underneath — **do not cut the audio**, the
   speaker's voice continues under every cutaway.
3. Apply the **0:50–0:57 desaturation** to the footage track: down to roughly
   20% saturation on "طعمها بايخ", then restore. This is an editor note, not a
   graphic — there is nothing to render for it. (The spec gives both a
   0:50–0:57 range and a duration of "four seconds", which disagree; the
   explicit range is what's implemented. `DESAT_OUT` in `scripts/assemble.mjs`
   if four was the intent.)
4. Export.

If a cutaway or the overlay shows a black box instead of alpha, the pixel
format is wrong. Re-render with `yuva444p10le`.

---

## Open items

Two things need a human with the footage. Neither blocks rendering.

**1. C6 chip wording — check against the audio.**
If the speaker says the English terms aloud ("three point lighting", "call to
action"), the chips should match his mouth rather than the dictionary. Set
`SPEAKER_SAYS_ENGLISH_TERMS = true` in `src/cues.ts` and the wording switches
to "كول تو أكشن" / "ثري بوينت لايتينج". Nothing else needs editing. Left
`false` because the audio was not available when this was built.

**2. C6 chip 3 vs. the speaker's hair.**
If his head sits higher in some shots than in the reference frames, chip 3 can
crowd it. Open `out/stills/c6.png` (PNG with alpha) over a real frame to check.
The fix is `STACK_OFFSET_Y` in `src/compositions/C6Overlay.tsx` — shift the
whole stack up ~40 design px, not individual chips. The hard right edge and the
spacing are the design.

Two smaller things worth an eye at the review pass:

- **C10 coverage.** القيمة should stay *partially* legible — "almost gone", not
  gone. It renders close to the edge of that. Judge it moving, not as a still:
  the tension is in the accumulation.
- **C9 legend.** The lower legend row's baseline lands at composition y ≈ 1536,
  a few pixels into the TikTok/Reels bottom bar (y > 1530). The glyph bodies
  sit above it; only descenders reach. Kept as approved — worth confirming on a
  real phone.

---

## How the code is organised

```
src/
  cues.ts                  cue sheet, durations, C6 wording switch
  Root.tsx                 composition registry
  theme/
    palette.ts             the sampled palette — the only colours allowed
    fonts.ts               the four faces + the RTL contract
    layout.ts              design ↔ composition coordinates, safe zones
    timing.ts              seconds → frames, shared easings
    bezier.ts              path length for the C9 line-draw
  components/              CutawayFrame, TileGrid, ParodyList, ChipStack,
                           DivergingLines, BuriedWord, ArabicText
  compositions/            one per cue; all timing lives here
```

**Coordinates.** The approved designs were drawn at "design scale" inside a
680 × 615 annotation canvas, with the video frame at `x=185, y=30, w=310,
h=551`. Rather than hand-convert every number, components draw into an SVG
whose `viewBox` *is* that rect (`src/theme/layout.ts`). The numbers in the
components are character-for-character the numbers in the spec, and font sizes
scale with everything else. Scale factor is 1080 / 310 ≈ 3.4839.

**Components are presentational; compositions own the timing.** That split is
what makes the set reusable across future videos.

### Two things to know before editing

**RTL text alignment is not what it looks like.** SVG's `text-anchor` is
direction-relative: under `direction: rtl`, `end` anchors the text's *left*
edge. The spec's `text-anchor="end"` always means "flush right", so
`ArabicText` takes a **visual** `align` prop (`right` / `center` / `left`) and
does the mapping once. Use it; do not set `textAnchor` directly.

**Never render Arabic with FFmpeg `drawtext`.** No shaping, no bidi — letters
come out disconnected and reversed. Chrome does the shaping, which is the
reason this is a Remotion project at all.

### Deviations from the spec, and why

- **Cutaway backgrounds are full-bleed**, not the spec's `rx="6"` rect. That
  radius describes the phone-screen frame in the annotation canvas;
  reproducing it on an exported clip would leave four black notches in the
  corners.
- **The C10 subtitle fades in at 1:28.5**, not 1:30. The spec puts the fade at
  1:30, which is also the cue's out-point — it would never be on screen. Read
  as "on screen by 1:30".
- **The dashed safe-zone guides are not reproduced.** They are annotation, per
  spec §3.

---

## Shooting notes for the next video

This set becomes cheap to reuse if the footage cooperates (spec §11):

- **Pause ~1 second between sections.** Clean silence gives clean caption
  boundaries and clean cue-in points.
- **Keep framing identical across videos** — same distance, same seat, same
  position. Then the components fit with no repositioning.
- **Say numbers and named lists clearly and in order.** Those become the
  graphics. "الهوك، والكول تو أكشن، والثري بوينت لايتينج" was ideal: three named
  things, three chips.
- **Leave the top of frame uncluttered** if you want overlays there.

Per-video loop once this exists: shoot → CapCut auto-captions → export SRT →
new cue timings in `src/cues.ts` → render → drag in.
