import React from 'react';
import {Composition} from 'remotion';
import {C10ValueBuried} from './compositions/C10ValueBuried';
import {C2TemplateGrid} from './compositions/C2TemplateGrid';
import {C5ParodyList} from './compositions/C5ParodyList';
import {C6Overlay} from './compositions/C6Overlay';
import {C9ViewsVsValue} from './compositions/C9ViewsVsValue';
import {COMP_HEIGHT, COMP_WIDTH, FPS} from './theme/layout';
import {DURATIONS} from './cues';

const frame = {
	width: COMP_WIDTH,
	height: COMP_HEIGHT,
	fps: FPS,
} as const;

/**
 * Two output categories, rendered differently (spec §2).
 *
 *   Overlay  — transparent, composited over the speaker. C6 only.
 *   Cutaways — opaque, replace the frame entirely. C2, C5, C9, C10.
 *
 * One composition per cue keeps the durations independent.
 */
export const RemotionRoot: React.FC = () => {
	return (
		<>
			{/*
			 * Transparent. Renders with alpha — no background fill anywhere in the
			 * tree. Check the checkerboard toggle in Studio before rendering.
			 */}
			<Composition
				id="Overlay"
				component={C6Overlay}
				durationInFrames={DURATIONS.C6}
				{...frame}
			/>

			{/* Opaque cutaways, one per cue. */}
			<Composition
				id="C2-TemplateGrid"
				component={C2TemplateGrid}
				durationInFrames={DURATIONS.C2}
				{...frame}
			/>
			<Composition
				id="C5-ParodyList"
				component={C5ParodyList}
				durationInFrames={DURATIONS.C5}
				{...frame}
			/>
			<Composition
				id="C9-ViewsVsValue"
				component={C9ViewsVsValue}
				durationInFrames={DURATIONS.C9}
				{...frame}
			/>
			<Composition
				id="C10-ValueBuried"
				component={C10ValueBuried}
				durationInFrames={DURATIONS.C10}
				{...frame}
			/>
		</>
	);
};
