import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArabicText} from '../components/ArabicText';
import {CutawayFrame} from '../components/CutawayFrame';
import {DivergingLines} from '../components/DivergingLines';
import {fadeIn, sec, travel} from '../theme/timing';
import {palette} from '../theme/palette';
import {reemKufi} from '../theme/fonts';

/**
 * C9 — Views vs value (cutaway, 1:01–1:14).
 *
 * Intent: the argument, in one image. Two lines crossing.
 *
 * Timing, relative to the cue in-point:
 *   0.0s   marigold path draws left→right over 1.2s, on "بتجيب فيوهات"
 *   6.0s   olive path draws, same duration, on "مخليانا شكلنا بايخ"
 *   8.0s   endpoint dots pop in
 *   9.0s   legend fades in
 *          hold to 13.0s
 */
export const C9ViewsVsValue: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const DRAW = sec(1.2);
	const VALUE_START = sec(6);
	const DOTS_START = sec(8);
	const LEGEND_START = sec(9);

	const dotScale = spring({
		frame: frame - DOTS_START,
		fps,
		config: {damping: 12, stiffness: 200, mass: 0.5},
	});

	return (
		<CutawayFrame background={palette.cream}>
			<ArabicText
				x={445}
				y={106}
				align="right"
				family={reemKufi}
				size={30}
				weight={500}
				fill={palette.charcoal}
			>
				في نفس الوقت
			</ArabicText>

			<DivergingLines
				viewsProgress={travel(frame, 0, DRAW, 0, 1)}
				valueProgress={travel(frame, VALUE_START, DRAW, 0, 1)}
				dotScale={frame < DOTS_START ? 0 : dotScale}
				legendOpacity={fadeIn(frame, LEGEND_START, sec(0.4))}
			/>
		</CutawayFrame>
	);
};
