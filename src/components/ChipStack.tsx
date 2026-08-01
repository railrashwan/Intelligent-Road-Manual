import React from 'react';
import {ArabicText} from './ArabicText';
import {palette} from '../theme/palette';
import {plexArabic} from '../theme/fonts';

const CHIP_HEIGHT = 34;

/**
 * Chip geometry from the spec. Each chip is right-aligned to x = 445 and sized
 * to its own label, so the stack has a hard right edge and a ragged left one.
 */
export const CHIPS = [
	{x: 345, y: 66, width: 100, textY: 89},
	{x: 280, y: 114, width: 165, textY: 137},
	{x: 235, y: 162, width: 210, textY: 185},
] as const;

export type ChipState = {opacity: number; dy: number};

/**
 * C6's tactic chips — the only graphic that sits *over* the speaker.
 *
 * Cream on the terracotta painting behind his head gives the contrast. There
 * is no background fill anywhere in this component; the composition renders
 * with alpha.
 *
 * `offsetY` exists for the risk noted in the spec: if his head sits higher in
 * some shots than in the reference frames, chip 3 can crowd his hair. Shift
 * the whole stack up ~40 design px (~140 composition px) rather than moving
 * chips individually — the right edge and the spacing are the design.
 */
export const ChipStack: React.FC<{
	labels: readonly string[];
	stateFor: (index: number) => ChipState;
	offsetY?: number;
}> = ({labels, stateFor, offsetY = 0}) => {
	return (
		<g transform={`translate(0 ${offsetY})`}>
			{labels.map((label, i) => {
				const chip = CHIPS[i];
				const {opacity, dy} = stateFor(i);
				if (opacity <= 0) {
					return null;
				}

				return (
					<g key={label} opacity={opacity} transform={`translate(0 ${dy})`}>
						<rect
							x={chip.x}
							y={chip.y}
							width={chip.width}
							height={CHIP_HEIGHT}
							rx={CHIP_HEIGHT / 2}
							fill={palette.cream}
						/>
						<ArabicText
							x={432}
							y={chip.textY}
							align="right"
							family={plexArabic}
							size={17}
							weight={500}
							fill={palette.charcoal}
						>
							{label}
						</ArabicText>
					</g>
				);
			})}
		</g>
	);
};
