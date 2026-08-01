import React from 'react';
import {ArabicText} from './ArabicText';
import {AXIS_RULE, palette} from '../theme/palette';
import {cubicLength} from '../theme/bezier';
import {plexArabic} from '../theme/fonts';

/**
 * The two curves. Both run left → right, which is also the draw direction, so
 * a stroke-dashoffset animation reads as the line being drawn rather than
 * uncovered.
 */
type LineSpec = {
	d: string;
	length: number;
	colour: string;
	end: {cx: number; cy: number};
};

const VIEWS: LineSpec = {
	d: 'M225 383 C300 373 355 285 445 176',
	length: cubicLength([225, 383], [300, 373], [355, 285], [445, 176]),
	colour: palette.marigoldDeep,
	end: {cx: 445, cy: 176},
};

const VALUE: LineSpec = {
	d: 'M225 176 C300 191 355 321 445 383',
	length: cubicLength([225, 176], [300, 191], [355, 321], [445, 383]),
	colour: palette.olive,
	end: {cx: 445, cy: 383},
};

const Line: React.FC<{
	spec: LineSpec;
	progress: number;
}> = ({spec, progress}) => {
	if (progress <= 0) {
		return null;
	}

	return (
		<path
			d={spec.d}
			fill="none"
			stroke={spec.colour}
			strokeWidth={4}
			strokeLinecap="round"
			strokeDasharray={spec.length}
			strokeDashoffset={spec.length * (1 - progress)}
		/>
	);
};

const LegendRow: React.FC<{
	y: number;
	colour: string;
	label: string;
}> = ({y, colour, label}) => (
	<g>
		<line
			x1={418}
			y1={y}
			x2={442}
			y2={y}
			stroke={colour}
			strokeWidth={4}
			strokeLinecap="round"
		/>
		<ArabicText
			x={406}
			y={y + 6}
			align="right"
			family={plexArabic}
			size={18}
			fill={palette.charcoal}
		>
			{label}
		</ArabicText>
	</g>
);

/**
 * C9: the argument in one image — views rising while value falls.
 *
 * No axis labels, no numbers, no data source. This is deliberate. Inventing
 * plausible figures would look more professional and would be dishonest in a
 * video attacking manipulative content. An unlabelled chart reads honestly as
 * a claim being made, not as evidence that does not exist.
 *
 * Do not add numbers.
 */
export const DivergingLines: React.FC<{
	viewsProgress: number;
	valueProgress: number;
	dotScale: number;
	legendOpacity: number;
}> = ({viewsProgress, valueProgress, dotScale, legendOpacity}) => {
	return (
		<g>
			<line
				x1={222}
				y1={398}
				x2={450}
				y2={398}
				stroke={AXIS_RULE}
				strokeWidth={1.5}
			/>

			<Line spec={VIEWS} progress={viewsProgress} />
			<Line spec={VALUE} progress={valueProgress} />

			{dotScale > 0 ? (
				<g>
					<circle
						cx={VIEWS.end.cx}
						cy={VIEWS.end.cy}
						r={6 * dotScale}
						fill={VIEWS.colour}
					/>
					<circle
						cx={VALUE.end.cx}
						cy={VALUE.end.cy}
						r={6 * dotScale}
						fill={VALUE.colour}
					/>
				</g>
			) : null}

			{legendOpacity > 0 ? (
				<g opacity={legendOpacity}>
					<LegendRow y={437} colour={VIEWS.colour} label="المشاهدات" />
					<LegendRow y={465} colour={VALUE.colour} label="القيمة" />
				</g>
			) : null}
		</g>
	);
};
