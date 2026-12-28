import React, { useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#%';

function ScrambleChar({ char }) {
	const [displayChar, setDisplayChar] = useState(char);
	const intervalRef = useRef(null);
	const timeoutRef = useRef(null);

	useEffect(() => {
		setDisplayChar(char);
	}, [char]);

	useEffect(() => {
		return () => {
			clearInterval(intervalRef.current);
			clearTimeout(timeoutRef.current);
		};
	}, []);

	if (char === ' ') {
		return <span className='inline-block w-[0.35em]' aria-hidden='true' />;
	}

	const scramble = () => {
		clearInterval(intervalRef.current);
		clearTimeout(timeoutRef.current);

		let ticks = 0;
		const totalTicks = 7;
		intervalRef.current = setInterval(() => {
			ticks += 1;
			setDisplayChar(CHARS[Math.floor(Math.random() * CHARS.length)]);

			if (ticks >= totalTicks) {
				clearInterval(intervalRef.current);
				setDisplayChar(char);
			}
		}, 45);

		timeoutRef.current = setTimeout(() => {
			clearInterval(intervalRef.current);
			setDisplayChar(char);
		}, totalTicks * 45 + 60);
	};

	return (
		<span
			onMouseEnter={scramble}
			onFocus={scramble}
			tabIndex={0}
			className='inline-block w-[1ch] cursor-pointer select-none text-center transition-colors duration-150 hover:text-neutral-600 focus-visible:text-neutral-600 focus-visible:outline-none'
		>
			{displayChar}
		</span>
	);
}

export function ScrambleHeading({ text, className = '' }) {
	return (
		<h1 className={`font-mono uppercase tracking-[0.08em] ${className}`} aria-label={text}>
			{text.split('').map((char, index) => (
				<ScrambleChar key={`${char}-${index}`} char={char} />
			))}
		</h1>
	);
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
