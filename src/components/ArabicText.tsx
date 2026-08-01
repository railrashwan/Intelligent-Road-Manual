import React from 'react';
import {rtl} from '../theme/fonts';

/**
 * SVG text carrying the RTL contract from spec §5, so no call site can forget
 * it: `direction: rtl` on every element holding Arabic, and
 * `unicodeBidi: isolate` wherever Arabic could meet Latin or digits.
 *
 * The spec writes the direction switch as `dir="rtl"`; the CSS `direction`
 * property is the same switch and, unlike the attribute, is typed on SVG
 * elements.
 *
 * `align` is *visual* — where the text sits relative to `x` on screen. This
 * matters: SVG's `text-anchor` is direction-relative, so under `direction:
 * rtl` the value `end` anchors the text's LEFT edge, which is the opposite of
 * what the spec's `text-anchor="end"` is drawing. Every such call site means
 * "flush right", so it maps to `align="right"` here and the mapping below
 * translates it once.
 */
const ANCHOR = {
	right: 'start',
	center: 'middle',
	left: 'end',
} as const;

export const ArabicText: React.FC<{
	/** Anchor point in design coordinates. */
	x: number;
	/** Baseline in design coordinates. */
	y: number;
	align?: keyof typeof ANCHOR;
	family: string;
	size: number;
	fill: string;
	weight?: number;
	opacity?: number;
	children: React.ReactNode;
}> = ({x, y, align = 'center', family, size, fill, weight = 400, opacity, children}) => {
	return (
		<text
			x={x}
			y={y}
			textAnchor={ANCHOR[align]}
			opacity={opacity}
			style={{
				...rtl,
				fontFamily: family,
				fontSize: size,
				fontWeight: weight,
				fill,
			}}
		>
			{children}
		</text>
	);
};
