/**
 * Coordinate system (spec §7).
 *
 * Every approved design was drawn at "design scale", inside a 680 × 615
 * annotation canvas, with the video frame occupying the rect
 * `x=185, y=30, w=310, h=551`.
 *
 * Rather than hand-convert every number — which is where transcription errors
 * come from — the components draw into an SVG whose viewBox *is* that rect.
 * The browser does the conversion, so the numbers in the components are
 * character-for-character the numbers in the spec, and font sizes scale with
 * everything else automatically.
 */

export const FPS = 30;
export const COMP_WIDTH = 1080;
export const COMP_HEIGHT = 1920;

/** The video frame within the annotation canvas. */
export const DESIGN = {
	x: 185,
	y: 30,
	width: 310,
	height: 551,
} as const;

/** 1080 / 310. Height checks out: 551 × 3.4839 ≈ 1920. */
export const SCALE = COMP_WIDTH / DESIGN.width;

/** Design px → composition px. */
export const toComp = (designPx: number) => designPx * SCALE;

/** Composition px → design px. Useful when reading a measurement off a still. */
export const toDesign = (compPx: number) => compPx / SCALE;

export const VIEW_BOX = `${DESIGN.x} ${DESIGN.y} ${DESIGN.width} ${DESIGN.height}`;

/**
 * Platform-UI safe zones (spec §3), in composition coordinates, converted to
 * design coordinates for use while building.
 *
 * TikTok and Reels draw their own chrome here:
 *   bottom bar   y > 1530 comp  →  y > 469.2 design
 *   right buttons x >  920 comp  →  x > 449.1 design
 *
 * These are here as documentation only. The dashed guide lines in the spec's
 * SVGs are annotation — they are deliberately not reproduced in any component.
 */
export const SAFE_ZONE_COMP = {
	bottom: 1530,
	right: 920,
} as const;

export const SAFE_ZONE_DESIGN = {
	bottom: DESIGN.y + toDesign(SAFE_ZONE_COMP.bottom),
	right: DESIGN.x + toDesign(SAFE_ZONE_COMP.right),
} as const;
