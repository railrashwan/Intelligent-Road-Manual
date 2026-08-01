type Point = readonly [number, number];

const cubicAt = (
	t: number,
	p0: Point,
	p1: Point,
	p2: Point,
	p3: Point,
): Point => {
	const u = 1 - t;
	const a = u * u * u;
	const b = 3 * u * u * t;
	const c = 3 * u * t * t;
	const d = t * t * t;

	return [
		a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
		a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
	];
};

/**
 * Arc length of a cubic Bézier, by sampling.
 *
 * The alternative — reading `getTotalLength()` off a ref — needs a mounted DOM
 * node, which means the first frame of a render can paint before the length is
 * known and the line flashes in fully drawn. Computing it up front keeps the
 * stroke-dashoffset animation deterministic on every frame.
 */
export const cubicLength = (
	p0: Point,
	p1: Point,
	p2: Point,
	p3: Point,
	samples = 256,
) => {
	let length = 0;
	let previous = p0;

	for (let i = 1; i <= samples; i++) {
		const current = cubicAt(i / samples, p0, p1, p2, p3);
		length += Math.hypot(current[0] - previous[0], current[1] - previous[1]);
		previous = current;
	}

	return length;
};
