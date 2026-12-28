import React, { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#%';

export function ScrambleHeading({ text, className = '' }) {
	const [output, setOutput] = useState(text);

	useEffect(() => {
		let frame = 0;
		const total = text.length;

		const timer = setInterval(() => {
			const next = text
				.split('')
				.map((char, idx) => {
					if (char === ' ') return ' ';
					if (idx < frame) return char;
					if (idx <= frame + 1) {
						return CHARS[Math.floor(Math.random() * CHARS.length)];
					}
					return '';
				})
				.join('');

			setOutput(next);
			frame += 0.55;

			if (frame >= total + 1) {
				clearInterval(timer);
				setOutput(text);
			}
		}, 32);

		return () => clearInterval(timer);
	}, [text]);

	return <h1 className={`font-mono uppercase tracking-[0.08em] ${className}`}>{output}</h1>;
}

export function TypewriterLines({ line1, line2 }) {
	const full = `${line1}\n${line2}`;
	const [count, setCount] = useState(0);

	useEffect(() => {
		setCount(0);
		const timer = setInterval(() => {
			setCount(c => {
				if (c >= full.length) {
					clearInterval(timer);
					return c;
				}
				return c + 1;
			});
		}, 38);

		return () => clearInterval(timer);
	}, [full]);

	const shown = full.slice(0, count).split('\n');
	const done = count >= full.length;

	return (
		<div className='font-mono text-xs leading-[1.25] tracking-[0.18em] text-[#111111] uppercase'>
			<div>
				{shown[0] || ''}
				{!done && shown.length === 1 && (
					<span className='ml-0.5 inline-block h-[1em] w-[0.55em] bg-[#111111] align-middle' />
				)}
			</div>
			<div>
				{shown[1] || ''}
				{!done && shown.length > 1 && (
					<span className='ml-0.5 inline-block h-[1em] w-[0.55em] bg-[#111111] align-middle' />
				)}
			</div>
		</div>
	);
}
