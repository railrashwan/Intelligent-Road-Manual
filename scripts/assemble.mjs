#!/usr/bin/env node
/**
 * Assemble the finished video: speaker footage + the four cutaways + the
 * transparent overlay + the desaturation beat, in one ffmpeg pass.
 *
 *   npm run assemble -- path/to/footage.mp4 [out/final.mp4]
 *
 * This is the headless equivalent of the CapCut assembly in spec §10. Use
 * whichever you prefer — the result is the same. CapCut is easier to eyeball;
 * this is repeatable and survives a re-render of any single cue.
 *
 * The audio is copied from the footage untouched. The speaker's voice runs
 * under every cutaway — that is the whole point of them being cutaways.
 *
 * Requires a full ffmpeg on PATH (the one bundled with Remotion is stripped
 * down and has no overlay/hue filters).
 */
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync} from 'node:fs';
import {dirname} from 'node:path';

/**
 * Placement in the finished video. Must stay in step with `src/cues.ts` —
 * that file drives what gets rendered, this one drives where it lands.
 */
const CUTAWAYS = [
	{file: 'out/c2-template-grid.mp4', in: 8, out: 13},
	{file: 'out/c5-parody-list.mp4', in: 29, out: 35},
	{file: 'out/c9-views-vs-value.mp4', in: 61, out: 74},
	{file: 'out/c10-value-buried.mp4', in: 79, out: 90},
];

/**
 * The transparent overlay. Prefers the ProRes; falls back to the WebM, which
 * is the documented CapCut fallback and carries the same alpha.
 *
 * It runs to 49.5 rather than 49 so the 0.4s fade-out — which the spec places
 * *at* 0:49 — plays out instead of being cut mid-fade.
 */
const OVERLAY_CANDIDATES = ['out/overlay.mov', 'out/overlay.webm'];
const OVERLAY_IN = 40;
const OVERLAY_OUT = 49.5;

/**
 * The desaturation beat on "طعمها بايخ" (spec §6, editor note).
 *
 * Note the spec gives both a range of 0:50–0:57 and a duration of "four
 * seconds", which disagree. The explicit range wins here. If four seconds was
 * the intent, set DESAT_OUT to 54.
 */
const DESAT_IN = 50;
const DESAT_OUT = 57;
const DESAT_SATURATION = 0.2; // "roughly 20% saturation"

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;

const [, , footage, output = 'out/final.mp4'] = process.argv;

if (!footage) {
	console.error(
		'Usage: npm run assemble -- path/to/footage.mp4 [out/final.mp4]',
	);
	process.exit(1);
}

if (!existsSync(footage)) {
	console.error(`Footage not found: ${footage}`);
	process.exit(1);
}

const overlay = OVERLAY_CANDIDATES.find((f) => existsSync(f));
const missing = [
	...CUTAWAYS.map((c) => c.file).filter((f) => !existsSync(f)),
	...(overlay ? [] : ['out/overlay.mov (or out/overlay.webm)']),
];

if (missing.length) {
	console.error('Missing rendered clips:\n  ' + missing.join('\n  '));
	console.error('\nRun `npm run render:all` first.');
	process.exit(1);
}

const inputs = [footage, overlay, ...CUTAWAYS.map((c) => c.file)];

/**
 * Normalise the footage to the composition frame before anything is laid over
 * it. `increase` + `crop` centre-crops rather than squashing if the source is
 * not exactly 9:16; for footage that already is, both are a no-op.
 */
const steps = [
	`[0:v]scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=increase,` +
		`crop=${WIDTH}:${HEIGHT},fps=${FPS},setsar=1,` +
		`hue=s=${DESAT_SATURATION}:enable='between(t,${DESAT_IN},${DESAT_OUT})'[base]`,
];

let current = 'base';

// Cutaways replace the picture entirely; the overlay composites over it.
// `eof_action=pass` keeps the footage running once a clip has finished.
CUTAWAYS.forEach((cue, i) => {
	const input = i + 2;
	const label = `cut${i}`;
	const next = i === CUTAWAYS.length - 1 ? 'cutdone' : `stage${i}`;

	steps.push(`[${input}:v]setpts=PTS-STARTPTS+${cue.in}/TB[${label}]`);
	steps.push(
		`[${current}][${label}]overlay=0:0:eof_action=pass:` +
			`enable='between(t,${cue.in},${cue.out})'[${next}]`,
	);
	current = next;
});

steps.push(`[1:v]setpts=PTS-STARTPTS+${OVERLAY_IN}/TB[ov]`);
steps.push(
	`[${current}][ov]overlay=0:0:eof_action=pass:` +
		`enable='between(t,${OVERLAY_IN},${OVERLAY_OUT})',format=yuv420p[vout]`,
);

const args = [
	'-hide_banner',
	'-y',
	...inputs.flatMap((f) => ['-i', f]),
	'-filter_complex',
	steps.join(';'),
	'-map',
	'[vout]',
	// Optional: footage without an audio track still assembles.
	'-map',
	'0:a?',
	'-c:a',
	'copy',
	'-c:v',
	'libx264',
	'-preset',
	'slow',
	'-crf',
	'18',
	'-pix_fmt',
	'yuv420p',
	'-movflags',
	'+faststart',
	output,
];

mkdirSync(dirname(output), {recursive: true});

console.log(`Overlay source: ${overlay}`);
console.log(`Assembling → ${output}\n`);

execFileSync('ffmpeg', args, {stdio: 'inherit'});

console.log(`\nDone: ${output}`);
