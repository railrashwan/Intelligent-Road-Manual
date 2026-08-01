import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COMP_HEIGHT, COMP_WIDTH, VIEW_BOX} from '../theme/layout';

/**
 * The drawing surface every cue shares.
 *
 * Children are authored in *design* coordinates — the same numbers that appear
 * in the spec's SVG blocks — and the viewBox maps them onto the 1080 × 1920
 * frame. Nothing needs converting by hand.
 *
 * No background of its own, so this is also what the transparent Overlay
 * composition uses.
 */
export const DesignSurface: React.FC<{children: React.ReactNode}> = ({
	children,
}) => {
	return (
		<AbsoluteFill>
			<svg
				width={COMP_WIDTH}
				height={COMP_HEIGHT}
				viewBox={VIEW_BOX}
				xmlns="http://www.w3.org/2000/svg"
			>
				{children}
			</svg>
		</AbsoluteFill>
	);
};

/**
 * An opaque cutaway: the picture is replaced entirely, the speaker's voice
 * continues underneath.
 *
 * The background is painted full-bleed rather than as the spec's
 * `rx="6"` rect. That radius describes the phone-screen frame in the
 * annotation canvas; reproducing it on an exported clip would leave four
 * black notches in the corners of the finished video.
 */
export const CutawayFrame: React.FC<{
	background: string;
	children: React.ReactNode;
}> = ({background, children}) => {
	return (
		<AbsoluteFill style={{backgroundColor: background}}>
			<DesignSurface>{children}</DesignSurface>
		</AbsoluteFill>
	);
};
