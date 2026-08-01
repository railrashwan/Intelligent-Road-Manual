/**
 * Typography (spec §5). All four faces load through @remotion/google-fonts,
 * which registers a delayRender() handle internally — rendering will not start
 * until the font files are in memory, so no frame ever ships with a fallback
 * face.
 *
 * Weights and subsets are pinned deliberately. Loading the full family costs
 * dozens of network requests per render and is the usual cause of font-loading
 * timeouts.
 */
import {loadFont as loadAmiri} from '@remotion/google-fonts/Amiri';
import {loadFont as loadCairo} from '@remotion/google-fonts/Cairo';
import {loadFont as loadIBMPlexSansArabic} from '@remotion/google-fonts/IBMPlexSansArabic';
import {loadFont as loadReemKufi} from '@remotion/google-fonts/ReemKufi';

/** Display / cutaway titles. The house face. */
export const reemKufi = loadReemKufi('normal', {
	weights: ['500'],
	subsets: ['arabic'],
}).fontFamily;

/** Small text, chips, labels. Stays readable below 20px where Reem Kufi tires. */
export const plexArabic = loadIBMPlexSansArabic('normal', {
	weights: ['400', '500'],
	subsets: ['arabic'],
}).fontFamily;

/**
 * C10 ONLY, on the word القيمة. 19th-century Naskh.
 * Using it twice spends the effect.
 */
export const amiri = loadAmiri('normal', {
	weights: ['400'],
	subsets: ['arabic'],
}).fontFamily;

/**
 * C5 ONLY, on the parody card. The most overused Arabic webfont online — the
 * joke wears the uniform of the thing being mocked.
 */
export const cairo = loadCairo('normal', {
	weights: ['500', '700'],
	subsets: ['arabic'],
}).fontFamily;

/**
 * Applied to every element that holds Arabic (spec §5).
 *
 * `unicodeBidi: 'isolate'` matters wherever Arabic sits next to Latin or
 * digits. It is cheap and harmless on pure-Arabic runs, so it goes everywhere
 * rather than being a judgement call per string.
 *
 * Chrome does the shaping. Never fall back to FFmpeg `drawtext` for Arabic —
 * no shaping, no bidi, letters come out disconnected and reversed.
 */
export const rtl = {
	direction: 'rtl',
	unicodeBidi: 'isolate',
} as const;
