import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ArabicText} from '../components/ArabicText';
import {CutawayFrame} from '../components/CutawayFrame';
import {TileGrid} from '../components/TileGrid';
import {fadeIn, sec, snap} from '../theme/timing';
import {palette} from '../theme/palette';
import {plexArabic, reemKufi} from '../theme/fonts';

/**
 * C2 — Template grid (cutaway, 0:08–0:13).
 *
 * Intent: monotony. Nine identical, deliberately boring tiles. The point is
 * sameness, and sameness should not be loud.
 *
 * Timing, relative to the cue in-point:
 *   0.0s  background + title, hard cut — no fade
 *   0.0s  first three tiles fade in over 0.3s
 *   2.0s  remaining six snap in, staggered 0.06s apart, on "يستنسخوهم"
 *   3.5s  subtitle fades in
 *   5.0s  hard cut back to the speaker
 */
export const C2TemplateGrid: React.FC = () => {
	const frame = useCurrentFrame();

	const FIRST_ROW_FADE = sec(0.3);
	const SNAP_START = sec(2);
	const SNAP_STAGGER = 0.06 * 30; // 1.8 frames — sub-frame stagger, kept exact
	const SUBTITLE_START = sec(3.5);

	const opacityFor = (revealIndex: number) => {
		// The top row fades; the remaining six snap. The contrast is the beat —
		// the second wave should feel like duplication, not like animation.
		if (revealIndex < 3) {
			return fadeIn(frame, 0, FIRST_ROW_FADE);
		}
		return snap(frame, SNAP_START + (revealIndex - 3) * SNAP_STAGGER);
	};

	return (
		<CutawayFrame background={palette.cream}>
			<ArabicText
				x={340}
				y={122}
				family={reemKufi}
				size={31}
				weight={500}
				fill={palette.charcoal}
			>
				٣ أو ٤ تمبلت
			</ArabicText>

			<TileGrid opacityFor={opacityFor} />

			<ArabicText
				x={340}
				y={452}
				family={plexArabic}
				size={16}
				fill={palette.charcoalSoft}
				opacity={fadeIn(frame, SUBTITLE_START, sec(0.4))}
			>
				وعمالين يستنسخوهم
			</ArabicText>
		</CutawayFrame>
	);
};
