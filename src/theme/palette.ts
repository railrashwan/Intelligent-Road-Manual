/**
 * Palette sampled from the footage (spec §4).
 *
 * Do not introduce colours outside this list.
 *
 * Hard rule: never fill a large area with MARIGOLD while the speaker is on
 * screen — his shirt already owns that colour. Marigold is safe inside the
 * cutaways (he is absent) and as a small accent.
 *
 * Everything is flat and matte: no gradients, no glows, no drop shadows.
 */
export const palette = {
	/** wall, backlight — cutaway backgrounds, chip fills, text on dark */
	cream: '#F6F1D4',
	/** wall in shadow — placeholder tiles */
	creamDeep: '#E5DDC0',
	/** speaker's shirt — accents on dark grounds only */
	marigold: '#EDA01E',
	/** lines/strokes on cream (contrast) */
	marigoldDeep: '#D18A12',
	/** sofa — secondary lines, labels */
	olive: '#66714D',
	/** third-tier labels */
	oliveLight: '#8A8461',
	/** painting — the parody card, warning-ish accents */
	terracotta: '#B85433',
	/** painting, shadow side */
	terracottaDeep: '#9E4429',
	/** mic — primary text */
	charcoal: '#1C1B19',
	/** secondary text on cream */
	charcoalSoft: '#5A5647',
	/** text on marigold fills */
	brownDark: '#5A2A0A',
} as const;

/**
 * The C9 baseline rule. Not in the palette table — it is the cream background
 * knocked back a step so the axis reads as a hairline rather than an element.
 */
export const AXIS_RULE = '#D8D0AE';
