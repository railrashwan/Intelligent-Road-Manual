import React from 'react';
import {ArabicText} from './ArabicText';
import {cairo} from '../theme/fonts';
import {palette} from '../theme/palette';

/** Baseline row centres from the spec. Five rows, evenly spaced. */
export const ROW_CY = [222, 272, 322, 372, 422];

/** Eastern Arabic numerals (spec §5). */
export const NUMERALS = ['١', '٢', '٣', '٤', '٥'];

export type RowState = {opacity: number; dx: number; dy: number};

/**
 * C5's list rows: a marigold disc carrying the item number, and the item text
 * running right-to-left away from it.
 *
 * Marigold is a large-ish fill here, which is only allowed because this is a
 * cutaway — the speaker is off screen and his shirt is not competing with it.
 */
export const ParodyList: React.FC<{
	items: readonly string[];
	stateFor: (index: number) => RowState;
}> = ({items, stateFor}) => {
	return (
		<g>
			{items.map((item, i) => {
				const {opacity, dx, dy} = stateFor(i);
				if (opacity <= 0) {
					return null;
				}
				const cy = ROW_CY[i];

				return (
					<g key={item} opacity={opacity} transform={`translate(${dx} ${dy})`}>
						<circle cx={428} cy={cy} r={14} fill={palette.marigold} />
						<ArabicText
							x={428}
							y={cy + 6}
							family={cairo}
							size={16}
							weight={700}
							fill={palette.brownDark}
						>
							{NUMERALS[i]}
						</ArabicText>
						<ArabicText
							x={404}
							y={cy + 6}
							align="right"
							family={cairo}
							size={17}
							weight={500}
							fill={palette.cream}
						>
							{item}
						</ArabicText>
					</g>
				);
			})}
		</g>
	);
};
