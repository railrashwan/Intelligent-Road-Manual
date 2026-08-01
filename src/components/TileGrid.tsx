import React from 'react';
import {palette} from '../theme/palette';

const COLS = [205, 299, 393];
const ROWS = [165, 253, 341];
const TILE_W = 82;
const TILE_H = 76;

/**
 * The nine tiles, in reveal order: top row first, and right-to-left within
 * each row so the grid fills the way the language reads.
 */
export const TILES = ROWS.flatMap((y) =>
	[...COLS].reverse().map((x) => ({x, y})),
);

/**
 * C2's placeholder thumbnail. Nine of these, identical.
 *
 * The point of the cue is sameness, and sameness should not be loud — so the
 * tile is a shape, a dot and a bar, and nothing else.
 */
const Tile: React.FC<{x: number; y: number; opacity: number}> = ({
	x,
	y,
	opacity,
}) => {
	if (opacity <= 0) {
		return null;
	}

	return (
		<g opacity={opacity}>
			<rect
				x={x}
				y={y}
				width={TILE_W}
				height={TILE_H}
				rx={4}
				fill={palette.creamDeep}
			/>
			<circle cx={x + 23} cy={y + 31} r={12} fill={palette.olive} />
			<rect
				x={x + 41}
				y={y + 55}
				width={30}
				height={7}
				rx={3}
				fill={palette.terracotta}
			/>
		</g>
	);
};

/**
 * Reusable 3 × 3 grid of identical placeholder tiles.
 *
 * Timing lives in the composition: pass an opacity per tile by reveal index.
 */
export const TileGrid: React.FC<{
	opacityFor: (revealIndex: number) => number;
}> = ({opacityFor}) => {
	return (
		<g>
			{TILES.map((tile, i) => (
				<Tile
					key={`${tile.x}-${tile.y}`}
					x={tile.x}
					y={tile.y}
					opacity={opacityFor(i)}
				/>
			))}
		</g>
	);
};
