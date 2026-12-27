import React, { useEffect, useRef, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&*';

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

	const handleMouseEnter = () => {
		clearInterval(intervalRef.current);
		clearTimeout(timeoutRef.current);

		let ticks = 0;
		const totalTicks = 7;

		intervalRef.current = setInterval(() => {
			ticks += 1;
			const randomChar = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
			setDisplayChar(randomChar);

			if (ticks >= totalTicks) {
				clearInterval(intervalRef.current);
				setDisplayChar(char);
			}
		}, 45);

		timeoutRef.current = setTimeout(
			() => {
				clearInterval(intervalRef.current);
				setDisplayChar(char);
			},
			totalTicks * 45 + 60,
		);
	};

	return (
		<span
			onMouseEnter={handleMouseEnter}
			className='inline-block w-[1ch] cursor-pointer select-none text-center transition-colors duration-150 hover:text-neutral-600'
		>
			{displayChar}
		</span>
	);
}

function ScrambleText({ text, className = '' }) {
	return (
		<span className={`inline-flex items-center font-mono ${className}`} aria-label={text}>
			{text.split('').map((char, index) => (
				<ScrambleChar key={`${char}-${index}`} char={char} />
			))}
		</span>
	);
}

function SoundBadge({ muted, onToggle }) {
	return (
		<button
			type='button'
			onClick={onToggle}
			aria-label={muted ? 'Unmute sound' : 'Mute sound'}
			className='group relative flex h-11 w-11 items-center justify-center focus:outline-none'
		>
			<svg
				viewBox='0 0 100 100'
				className='h-full w-full overflow-visible transition-transform duration-200 group-hover:scale-105 group-active:scale-95'
			>
				<polygon
					points={Array.from({ length: 36 }, (_, i) => {
						const angle = (i * Math.PI * 2) / 36;
						const radius = i % 2 === 0 ? 47 : 41;
						const x = 50 + radius * Math.cos(angle);
						const y = 50 + radius * Math.sin(angle);
						return `${x.toFixed(2)},${y.toFixed(2)}`;
					}).join(' ')}
					className='fill-[#b6b4ff] stroke-[#111111] stroke-[3.5] transition-colors duration-200 group-hover:fill-[#a3a0ff]'
				/>
			</svg>

			<svg
				viewBox='0 0 24 24'
				fill='none'
				stroke='currentColor'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
				className='relative z-10 h-5 w-5 text-[#111111]'
			>
				<path d='M11 5L6 9H2v6h4l5 4V5z' />
				{!muted ? (
					<>
						<path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
						<path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
					</>
				) : (
					<path d='M22 9l-6 6M16 9l6 6' />
				)}
			</svg>
		</button>
	);
}

export default function Header({
	name = 'Yusuf Khamdamov',
	subtitleTop = 'FULL-STACK DEV /',
	subtitleBottom = 'MENTOR / ARCHITECTURE',
	indexLabelTop = 'PORTFOLIO INDEX',
	indexLabelBottom = '2027 . VER . 02',
	onIndexClick,
}) {
	const [muted, setMuted] = useState(false);

	return (
		<header className='w-full border-b border-[#111111] bg-[#f4f4f4] text-[#111111]'>
			<div className='mx-auto flex min-h-[84px] max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3 md:px-10'>
				{/* Chap qism: Ism + kichik tavsif */}
				<div className='flex flex-wrap items-center gap-5 md:gap-7'>
					<a
						href='#top'
						className='text-2xl font-medium tracking-[0.08em] uppercase sm:text-3xl md:text-[34px]'
					>
						<ScrambleText text={name.toUpperCase()} />
					</a>

					<div className='font-mono text-[11px] leading-[1.25] tracking-[0.18em] text-[#111111] uppercase sm:text-xs'>
						<div>{subtitleTop}</div>
						<div>{subtitleBottom}</div>
					</div>
				</div>

				{/* O'ng qism: Ovoz belgisi + Portfolio Index tugmasi */}
				<div className='flex items-center gap-3.5'>
					<SoundBadge muted={muted} onToggle={() => setMuted(prev => !prev)} />

					<button
						type='button'
						onClick={onIndexClick}
						className='rounded-xl border border-[#111111] bg-[#f4f4f4] px-5 py-2.5 text-center font-mono text-[11px] leading-[1.3] tracking-[0.2em] text-[#111111] uppercase shadow-[0_2px_0_#111111] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0 active:shadow-none'
					>
						<div>{indexLabelTop}</div>
						<div>{indexLabelBottom}</div>
					</button>
				</div>
			</div>
		</header>
	);
}
