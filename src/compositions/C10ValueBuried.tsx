import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArabicText} from '../components/ArabicText';
import {BuriedWord, type LabelState} from '../components/BuriedWord';
import {CutawayFrame} from '../components/CutawayFrame';
import {fadeIn, sec} from '../theme/timing';
import {palette} from '../theme/palette';
import {plexArabic} from '../theme/fonts';

/**
 * C10 — Value buried (cutaway, 1:19–1:30).
 *
 * Intent: the emotional turn. The ordering is the whole point.
 *
 * Timing, relative to the cue in-point:
 *   0.0s        القيمة appears alone, in Amiri, clean. Held two full seconds —
 *               the viewer must read it and feel it before it is taken away.
 *   2.0–8.0s    the seven labels drop in one at a time, ~1s apart, each
 *               landing with a small settle (short overshoot, no bounce).
 *   9.5s        "بقت ضايعة" fades in underneath.
 *
 * On that last line: the spec puts the subtitle fade at 1:30, which is also
 * the cue's out-point — it would never be on screen. Read as "on screen by
 * 1:30", so the fade starts at 1:28.5 and holds through the cut. Flagged in
 * README §"Open items".
 */
export const C10ValueBuried: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const HOLD = sec(2);
	const LABEL_GAP = sec(1);
	const SUBTITLE_START = sec(9.5);

	const stateFor = (index: number): LabelState => {
		const start = HOLD + index * LABEL_GAP;

		// A spring that overshoots once and settles. Anything springier reads as
		// a bounce, which would make the pile-up cute instead of relentless.
		const settle = spring({
			frame: frame - start,
			fps,
			config: {damping: 14, stiffness: 130, mass: 0.7},
		});

		return {
			opacity: fadeIn(frame, start, sec(0.2)),
			dy: -14 * (1 - settle),
		};
	};

	return (
		<CutawayFrame background={palette.cream}>
			<BuriedWord
				wordOpacity={fadeIn(frame, 0, sec(0.4))}
				stateFor={stateFor}
			/>

			<ArabicText
				x={340}
				y={446}
				family={plexArabic}
				size={17}
				fill={palette.charcoalSoft}
				opacity={fadeIn(frame, SUBTITLE_START, sec(0.5))}
			>
				بقت ضايعة
			</ArabicText>
		</CutawayFrame>
	);
};
