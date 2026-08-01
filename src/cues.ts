import {at, sec} from './theme/timing';

/**
 * The cue sheet (spec §6).
 *
 * Five cues across 110 seconds. Do not add more. The speaker's argument is
 * that production noise crowds out substance — the graphics must not
 * contradict it. If a cue feels like it needs decoration, it is wrong.
 *
 * C1, C3, C4, C7, C8, C11 and C12 were considered and deliberately dropped.
 * Do not reinstate them.
 *
 * `in`/`out` are positions in the finished video, used only for the CapCut
 * placement notes below and in the README. Inside each composition, frame 0 is
 * the cue's in-point.
 */
export const cues = {
	C2: {
		title: 'Template grid',
		type: 'cutaway',
		in: at('0:08'),
		out: at('0:13'),
	},
	C5: {
		title: 'Parody listicle',
		type: 'cutaway',
		in: at('0:29'),
		out: at('0:35'),
	},
	C6: {
		title: 'Tactic chips',
		type: 'overlay',
		in: at('0:40'),
		out: at('0:49'),
	},
	C9: {
		title: 'Views vs value',
		type: 'cutaway',
		in: at('1:01'),
		out: at('1:14'),
	},
	C10: {
		title: 'Value buried',
		type: 'cutaway',
		in: at('1:19'),
		out: at('1:30'),
	},
} as const;

const span = (cue: {in: number; out: number}) => sec(cue.out - cue.in);

export const DURATIONS = {
	C2: span(cues.C2),
	C5: span(cues.C5),
	/**
	 * C6 runs 0:40–0:49, but the spec puts the 0.4s fade-out *at* 0:49. The
	 * composition therefore carries a half-second tail so the fade can finish
	 * inside the file rather than being clipped by the cut. Placement in CapCut
	 * is unchanged: drop it at 0:40.
	 */
	C6: span(cues.C6) + sec(0.5),
	C9: span(cues.C9),
	C10: span(cues.C10),
} as const;

/**
 * C6 open item (spec §8).
 *
 * If the speaker says the English terms aloud, the chips should match his
 * mouth — matching spoken words is stronger than matching the dictionary.
 * Confirm against the audio, then set this flag; nothing else needs editing.
 *
 * Left `false` because the audio was not available when this was built.
 * See README §"Open items".
 */
export const SPEAKER_SAYS_ENGLISH_TERMS = false;

export const CHIP_LABELS = SPEAKER_SAYS_ENGLISH_TERMS
	? ['الهوك', 'كول تو أكشن', 'ثري بوينت لايتينج']
	: ['الهوك', 'الكول تو أكشن', 'الإضاءة ثلاثية النقاط'];
