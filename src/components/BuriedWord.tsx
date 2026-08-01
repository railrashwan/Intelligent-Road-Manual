import React from 'react';
import {ArabicText} from './ArabicText';
import {amiri, plexArabic} from '../theme/fonts';
import {palette} from '../theme/palette';

const LABEL_HEIGHT = 30;

/**
 * The seven labels, in drop order. Positions are the spec's — they overlap the
 * word without covering it.
 *
 * Leaving القيمة partially legible is the point. Fully covered is a stronger
 * still and a weaker thing to watch; the tension comes from it being almost
 * gone.
 */
export const BURIAL_LABELS = [
	{text: 'هوك', x: 250, y: 246, width: 64, fill: palette.olive},
	{text: 'ثامبنيل', x: 330, y: 262, width: 90, fill: palette.terracotta},
	{text: 'إضاءة', x: 212, y: 290, width: 78, fill: palette.oliveLight},
	{text: 'كول تو أكشن', x: 300, y: 300, width: 125, fill: palette.olive},
	{text: 'مونتاج', x: 232, y: 330, width: 85, fill: palette.terracotta},
	{text: 'ترند', x: 350, y: 336, width: 70, fill: palette.oliveLight},
	{text: 'سبيد رامب', x: 262, y: 364, width: 110, fill: palette.olive},
] as const;

export type LabelState = {opacity: number; dy: number};

/**
 * C10: the emotional turn.
 *
 * The sequence matters more than the final frame — القيمة alone and clean
 * first, held long enough to read and feel, then taken away one label at a
 * time. Arriving together would just be a busy graphic; arriving one by one it
 * is an accumulation, which is what the script describes.
 *
 * Amiri appears here and nowhere else in the video.
 */
export const BuriedWord: React.FC<{
	wordOpacity: number;
	stateFor: (index: number) => LabelState;
}> = ({wordOpacity, stateFor}) => {
	return (
		<g>
			<ArabicText
				x={340}
				y={318}
				family={amiri}
				size={72}
				fill={palette.charcoal}
				opacity={wordOpacity}
			>
				القيمة
			</ArabicText>

			{BURIAL_LABELS.map((label, i) => {
				const {opacity, dy} = stateFor(i);
				if (opacity <= 0) {
					return null;
				}

				return (
					<g key={label.text} opacity={opacity} transform={`translate(0 ${dy})`}>
						<rect
							x={label.x}
							y={label.y}
							width={label.width}
							height={LABEL_HEIGHT}
							rx={15}
							fill={label.fill}
						/>
						<ArabicText
							x={label.x + label.width / 2}
							y={label.y + 20}
							family={plexArabic}
							size={15}
							weight={500}
							fill={palette.cream}
						>
							{label.text}
						</ArabicText>
					</g>
				);
			})}
		</g>
	);
};
