import {Easing, interpolate} from 'remotion';
import {FPS} from './layout';

/** Seconds → frames, rounded. Cue timings in the spec are written in seconds. */
export const sec = (seconds: number) => Math.round(seconds * FPS);

/** "m:ss" or "m:ss.s" → absolute seconds in the finished video. */
export const at = (timecode: string) => {
	const [minutes, seconds] = timecode.split(':');
	return Number(minutes) * 60 + Number(seconds);
};

/**
 * Standard fade/slide ease. The footage is soft and warm; linear moves read as
 * mechanical against it.
 */
export const EASE = Easing.out(Easing.cubic);

/**
 * Opacity 0 → 1 starting at `start`, lasting `duration` frames.
 * Clamped at both ends so a cue can be scrubbed from anywhere.
 */
export const fadeIn = (frame: number, start: number, duration: number) =>
	interpolate(frame, [start, start + duration], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: EASE,
	});

export const fadeOut = (frame: number, start: number, duration: number) =>
	interpolate(frame, [start, start + duration], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: EASE,
	});

/**
 * A value travelling `from` → `to` over `duration` frames from `start`.
 * Used for the slide component of every entrance.
 */
export const travel = (
	frame: number,
	start: number,
	duration: number,
	from: number,
	to: number,
) =>
	interpolate(frame, [start, start + duration], [from, to], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: EASE,
	});

/** Hard on/off. Used where the spec calls for a snap rather than a fade. */
export const snap = (frame: number, start: number) => (frame >= start ? 1 : 0);
