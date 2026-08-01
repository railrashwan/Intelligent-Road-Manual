import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ChipStack, type ChipState} from '../components/ChipStack';
import {CHIP_LABELS} from '../cues';
import {DesignSurface} from '../components/CutawayFrame';
import {fadeIn, fadeOut, sec, travel} from '../theme/timing';

/**
 * C6 — Tactic chips (OVERLAY, 0:40–0:49).
 *
 * The only cue composited over the speaker. Intent: each term appears exactly
 * as it is spoken, and the stack building up mirrors the pile-up being
 * described.
 *
 * Placement is the top band, above his head, over the painting — cream on
 * terracotta gives the contrast. There is no background fill anywhere in this
 * composition; verify with the checkerboard toggle in Studio before rendering.
 *
 * Timing, relative to the cue in-point:
 *   0.0s   chip 1 "الهوك" slides down 20px + fades in, 0.25s
 *   3.0s   chip 2
 *   6.0s   chip 3
 *   9.0s   all three fade out together, 0.4s
 *
 * See src/cues.ts for the chip wording, and README §"Open items" for the
 * spoken-English-terms question that decides it.
 */

/**
 * Set this if the speaker's head sits higher than in the reference frames and
 * chip 3 crowds his hair. Design px; ~40 shifts the stack ~140 composition px.
 * Check on the still proof over real footage first.
 */
const STACK_OFFSET_Y = 0;

export const C6Overlay: React.FC = () => {
	const frame = useCurrentFrame();

	const CHIP_STARTS = [sec(0), sec(3), sec(6)];
	const CHIP_IN = sec(0.25);
	const FADE_OUT_START = sec(9);

	const groupOpacity = fadeOut(frame, FADE_OUT_START, sec(0.4));

	const stateFor = (index: number): ChipState => {
		const start = CHIP_STARTS[index];

		return {
			opacity: fadeIn(frame, start, CHIP_IN) * groupOpacity,
			dy: travel(frame, start, CHIP_IN, -20, 0),
		};
	};

	return (
		<DesignSurface>
			<ChipStack
				labels={CHIP_LABELS}
				stateFor={stateFor}
				offsetY={STACK_OFFSET_Y}
			/>
		</DesignSurface>
	);
};
