import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ArabicText} from '../components/ArabicText';
import {CutawayFrame} from '../components/CutawayFrame';
import {ParodyList, type RowState} from '../components/ParodyList';
import {cairo} from '../theme/fonts';
import {fadeIn, sec, travel} from '../theme/timing';
import {palette} from '../theme/palette';

/**
 * The four pieces of generic advice, then the course plug. Item five is the
 * punchline, which is why it lands alone after a beat.
 */
const ITEMS = [
	'اصحى الساعة ٤ الفجر',
	'حمام مياه ساقعة',
	'اقرا ٥٢ كتاب في السنة',
	'بلوك كل الناس السلبية',
	'اشترك في الكورس بتاعي',
] as const;

/**
 * C5 — Parody listicle (cutaway, 0:29–0:35).
 *
 * Set in Cairo, the only cue that uses it: the most overused Arabic webfont
 * online, worn deliberately, because the joke wears the uniform of the thing
 * being mocked.
 *
 * Timing, relative to the cue in-point:
 *   0.0s        terracotta background + title in together
 *   0.5–1.5s    items 1–4 stack in, 0.25s apart
 *   4.0s        item 5 lands alone, after a deliberate beat
 *   6.0s        cut back
 */
export const C5ParodyList: React.FC = () => {
	const frame = useCurrentFrame();

	const STACK_START = sec(0.5);
	const STACK_GAP = sec(0.25);
	const ROW_IN = sec(0.25);
	const PUNCHLINE_START = sec(4);

	const stateFor = (index: number): RowState => {
		const start =
			index === 4 ? PUNCHLINE_START : STACK_START + index * STACK_GAP;

		return {
			opacity: fadeIn(frame, start, ROW_IN),
			dx: 0,
			dy: travel(frame, start, ROW_IN, 10, 0),
		};
	};

	return (
		<CutawayFrame background={palette.terracotta}>
			<ArabicText
				x={445}
				y={118}
				align="right"
				family={cairo}
				size={40}
				weight={700}
				fill={palette.cream}
			>
				٥ حاجات
			</ArabicText>
			<ArabicText
				x={445}
				y={158}
				align="right"
				family={cairo}
				size={25}
				weight={500}
				fill={palette.marigold}
			>
				عشان تبقى غني
			</ArabicText>

			<rect
				x={235}
				y={180}
				width={210}
				height={2}
				fill={palette.marigold}
				opacity={0.7}
			/>

			<ParodyList items={ITEMS} stateFor={stateFor} />
		</CutawayFrame>
	);
};
