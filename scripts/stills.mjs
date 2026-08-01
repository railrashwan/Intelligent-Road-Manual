#!/usr/bin/env node
/**
 * Build step 4: render one still per cue for the review pass.
 *
 * Each frame is chosen to be the cue at its fullest — everything on screen,
 * before any exit animation. Rejecting a design here costs a minute; rejecting
 * it after the final render costs an hour.
 *
 *   npm run stills
 */
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';

const STILLS = [
	// The Overlay still is PNG with alpha — open it over a frame of the footage
	// to check chip 3 against the top of the speaker's head.
	{id: 'Overlay', frame: 260, out: 'out/stills/c6-overlay.png'},
	{id: 'C2-TemplateGrid', frame: 140, out: 'out/stills/c2-template-grid.png'},
	{id: 'C5-ParodyList', frame: 150, out: 'out/stills/c5-parody-list.png'},
	{id: 'C9-ViewsVsValue', frame: 330, out: 'out/stills/c9-views-vs-value.png'},
	{id: 'C10-ValueBuried', frame: 320, out: 'out/stills/c10-value-buried.png'},
];

mkdirSync('out/stills', {recursive: true});

for (const {id, frame, out} of STILLS) {
	console.log(`→ ${id} @ frame ${frame}`);
	execFileSync(
		'npx',
		['remotion', 'still', id, out, `--frame=${frame}`, '--image-format=png'],
		{stdio: 'inherit'},
	);
}

console.log('\nStills written to out/stills/');
