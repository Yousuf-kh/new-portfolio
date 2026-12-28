import React, { useEffect, useState } from 'react';

const LAST_FIRST_KEY = 'yk_loader_last_first';

const STICKERS = [
	{ id: 'oval', width: 256, height: 118, render: () => <OvalPillSticker /> },
	{ id: 'year', width: 248, height: 108, render: () => <YearSticker /> },
	{ id: 'seal', width: 176, height: 176, render: () => <SealSticker /> },
	{ id: 'tri', width: 186, height: 182, render: () => <OrangeTriSticker /> },
	{ id: 'spec', width: 196, height: 222, render: () => <SpecCardSticker /> },
	{ id: 'flag', width: 178, height: 184, render: () => <FlagSticker /> },
	{ id: 'badge', width: 178, height: 178, render: () => <CodeBadgeSticker /> },
];

function rand(min, max) {
	return min + Math.random() * (max - min);
}

function pickStickerSequence() {
	let prevFirst = null;
	try {
		prevFirst = window.sessionStorage.getItem(LAST_FIRST_KEY);
	} catch {
		// sessionStorage mavjud bo'lmasa e'tiborsiz qoldiramiz
	}

	const pool = [...STICKERS];
	for (let i = pool.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}

	// Birinchi stiker ketma-ket reload'da aynan bir xil tushmasin
	if (prevFirst && pool[0].id === prevFirst) {
		[pool[0], pool[1]] = [pool[1], pool[0]];
	}

	try {
		window.sessionStorage.setItem(LAST_FIRST_KEY, pool[0].id);
	} catch {
		// e'tiborsiz qoldiramiz
	}

	const angles = [rand(-15, -5), rand(5, 16), rand(-12, 12)];
	const offsets = [
		{ x: rand(-12, 12), y: rand(-8, 8) },
		{ x: rand(-16, 16), y: rand(-10, 10) },
		{ x: rand(-12, 12), y: rand(-12, 12) },
	];

	return pool.slice(0, 3).map((item, idx) => ({
		...item,
		angle: angles[idx],
		x: offsets[idx].x,
		y: offsets[idx].y,
	}));
}

export default function PageLoader({ onDone }) {
	const [sequence] = useState(() => pickStickerSequence());
	const [visibleCount, setVisibleCount] = useState(0);
	const [fading, setFading] = useState(false);

	useEffect(() => {
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

		const timers = [];

		if (reduced) {
			setVisibleCount(1);
			timers.push(window.setTimeout(() => setFading(true), 220));
			timers.push(window.setTimeout(() => onDone?.(), 440));
		} else {
			timers.push(window.setTimeout(() => setVisibleCount(1), 90));
			timers.push(window.setTimeout(() => setVisibleCount(2), 590));
			timers.push(window.setTimeout(() => setVisibleCount(3), 1090));
			timers.push(window.setTimeout(() => setFading(true), 1660));
			timers.push(window.setTimeout(() => onDone?.(), 1960));
		}

		return () => {
			document.body.style.overflow = prevOverflow;
			timers.forEach(id => window.clearTimeout(id));
		};
		// onDone faqat mount vaqtida bitta tsikl bilan ishlaydi
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<div
			className={`pl-overlay ${fading ? 'pl-overlay--fade' : ''}`}
			role='status'
			aria-label='Sahifa yuklanmoqda'
		>
			{' '}
			<style>{css}</style>{' '}
			<div className='pl-stage' aria-hidden='true'>
				{' '}
				{sequence.map((sticker, idx) => {
					if (idx >= visibleCount) return null;
					return (
						<div
							key={sticker.id}
							className='pl-slot'
							style={{
								zIndex: idx + 1,
								'--pl-rot': `${sticker.angle.toFixed(1)}deg`,
								'--pl-x': `${sticker.x.toFixed(1)}px`,
								'--pl-y': `${sticker.y.toFixed(1)}px`,
								width: `${sticker.width}px`,
								height: `${sticker.height}px`,
							}}
						>
							<div className='pl-sticker'>{sticker.render()}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

/* ---------- 7 TA DIE-CUT STIKER ---------- */

function OvalPillSticker() {
	return (
		<svg viewBox='0 0 260 118' className='pl-svg'>
			<ellipse cx='130' cy='59' rx='124' ry='52' fill='#A4AEFA' stroke='#8B96EB' strokeWidth='2' />
			<ellipse
				cx='130'
				cy='59'
				rx='116'
				ry='44'
				fill='none'
				stroke='rgba(17,17,17,0.28)'
				strokeWidth='1.5'
				strokeDasharray='4 4'
			/>
			{/* Doira ichidagi Y */}
			<circle cx='72' cy='59' r='24' fill='none' stroke='#111111' strokeWidth='3.2' />
			<text
				x='72'
				y='68'
				textAnchor='middle'
				fill='#111111'
				fontFamily='Space Mono, monospace'
				fontSize='26'
				fontWeight='700'
			>
				Y
			</text>
			{/* Kofe chashkasi */}
			<path
				d='M118 33 C118 38 122 38 122 43 M128 31 C128 36 132 36 132 41 M138 33 C138 38 142 38 142 43'
				fill='none'
				stroke='#111111'
				strokeWidth='2.6'
				strokeLinecap='round'
			/>
			<path d='M112 49 H148 V67 C148 77 140 83 130 83 C120 83 112 77 112 67 Z' fill='#111111' />
			<path
				d='M148 53 H155 C160 53 163 56 163 61 C163 66 160 69 155 69 H148'
				fill='none'
				stroke='#111111'
				strokeWidth='3.4'
			/>
			{/* Kvadrat strelka */}
			<rect x='178' y='42' width='36' height='36' rx='6' fill='#111111' />
			<path
				d='M187 69 L205 51 M191 51 H205 V65'
				fill='none'
				stroke='#A4AEFA'
				strokeWidth='3.8'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}

function YearSticker() {
	return (
		<svg viewBox='0 0 250 108' className='pl-svg'>
			<rect
				x='8'
				y='14'
				width='234'
				height='80'
				rx='40'
				fill='#C4FA7C'
				stroke='#A4E157'
				strokeWidth='2'
			/>
			<text
				x='125'
				y='67'
				textAnchor='middle'
				fill='#111111'
				fontFamily='Space Mono, monospace'
				fontSize='40'
				fontWeight='700'
				letterSpacing='2'
			>
				© 2027
			</text>
		</svg>
	);
}

function SealSticker() {
	// 16 tishli qirrali moviy stiker
	const points = Array.from({ length: 32 }, (_, i) => {
		const angle = (i * Math.PI) / 16;
		const r = i % 2 === 0 ? 78 : 66;
		return `${(88 + Math.cos(angle) * r).toFixed(1)},${(88 + Math.sin(angle) * r).toFixed(1)}`;
	}).join(' ');

	return (
		<svg viewBox='0 0 176 176' className='pl-svg'>
			<polygon
				points={points}
				fill='#CBE9FA'
				stroke='#111111'
				strokeWidth='2'
				strokeLinejoin='round'
			/>
			{/* Ikki kesishuvchi ijodiy doira / profil */}
			<circle cx='72' cy='88' r='30' fill='none' stroke='#111111' strokeWidth='3.2' />
			<circle cx='104' cy='88' r='30' fill='none' stroke='#111111' strokeWidth='3.2' />
			<path
				d='M84 74 L74 88 L84 102 M92 74 L102 88 L92 102'
				fill='none'
				stroke='#111111'
				strokeWidth='3.2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}

function OrangeTriSticker() {
	return (
		<svg viewBox='0 0 190 184' className='pl-svg'>
			<path
				d='M95 16 C120 16 168 106 166 132 C164 160 120 168 95 168 C70 168 26 160 24 132 C22 106 70 16 95 16 Z'
				fill='#FF7A4D'
				stroke='#111111'
				strokeWidth='3.2'
				strokeLinejoin='round'
			/>
			<circle cx='95' cy='70' r='24' fill='#111111' />
			<circle cx='67' cy='120' r='24' fill='#111111' />
			<circle cx='123' cy='120' r='24' fill='#111111' />
			<circle cx='95' cy='103' r='14' fill='#FF7A4D' />
		</svg>
	);
}

function SpecCardSticker() {
	return (
		<svg viewBox='0 0 196 222' className='pl-svg'>
			<rect
				x='8'
				y='8'
				width='180'
				height='206'
				rx='16'
				fill='#FFFFFF'
				stroke='rgba(17,17,17,0.14)'
				strokeWidth='1.5'
			/>
			<text
				x='26'
				y='46'
				fill='#111111'
				fontFamily='Space Mono, monospace'
				fontSize='22'
				fontWeight='700'
				letterSpacing='1'
			>
				YUSUF
			</text>
			<text
				x='26'
				y='62'
				fill='#444444'
				fontFamily='Space Mono, monospace'
				fontSize='8.5'
				fontWeight='700'
				letterSpacing='0.8'
			>
				PORTFOLIO // V02
			</text>
			<line
				x1='26'
				y1='74'
				x2='170'
				y2='74'
				stroke='#111111'
				strokeWidth='1'
				strokeDasharray='3 3'
			/>
			<text x='26' y='96' fill='#222222' fontFamily='Space Mono, monospace' fontSize='8'>
				• REACT / NEXT.JS
			</text>
			<text x='26' y='110' fill='#222222' fontFamily='Space Mono, monospace' fontSize='8'>
				• NODE / MONGODB
			</text>
			<text x='26' y='124' fill='#222222' fontFamily='Space Mono, monospace' fontSize='8'>
				• THREE.JS / MOTION
			</text>
			<text x='26' y='138' fill='#222222' fontFamily='Space Mono, monospace' fontSize='8'>
				• TASHKENT, UZ
			</text>
			<text
				x='26'
				y='190'
				fill='#111111'
				fontFamily='Space Mono, monospace'
				fontSize='40'
				fontWeight='700'
			>
				&lt;/&gt;
			</text>
			{/* Mini globus */}
			<circle cx='152' cy='176' r='18' fill='none' stroke='#111111' strokeWidth='1.6' />
			<ellipse cx='152' cy='176' rx='8' ry='18' fill='none' stroke='#111111' strokeWidth='1.4' />
			<line x1='134' y1='176' x2='170' y2='176' stroke='#111111' strokeWidth='1.4' />
		</svg>
	);
}

function FlagSticker() {
	return (
		<svg viewBox='0 0 180 184' className='pl-svg'>
			<polygon
				points='20,16 154,28 164,166 26,154'
				fill='#B9FF70'
				stroke='#111111'
				strokeWidth='2.4'
				strokeLinejoin='round'
			/>
			{/* Chap bayroq */}
			<path d='M52 52 V132' stroke='#111111' strokeWidth='5.5' strokeLinecap='round' />
			<path d='M52 56 L92 60 L92 98 L52 94 Z' fill='#111111' />
			<rect x='60' y='64' width='12' height='10' fill='#B9FF70' />
			<rect x='74' y='78' width='12' height='10' fill='#B9FF70' />
			{/* O'ng bayroq */}
			<path d='M104 62 V136' stroke='#111111' strokeWidth='5.5' strokeLinecap='round' />
			<path d='M104 66 L142 70 L132 104 L104 100 Z' fill='#111111' />
		</svg>
	);
}

function CodeBadgeSticker() {
	const points = Array.from({ length: 24 }, (_, i) => {
		const angle = (i * Math.PI) / 12;
		const r = i % 2 === 0 ? 78 : 66;
		return `${(89 + Math.cos(angle) * r).toFixed(1)},${(89 + Math.sin(angle) * r).toFixed(1)}`;
	}).join(' ');

	return (
		<svg viewBox='0 0 178 178' className='pl-svg'>
			<polygon
				points={points}
				fill='#B6BCFA'
				stroke='#111111'
				strokeWidth='2.2'
				strokeLinejoin='round'
			/>
			{/* Bold audio/signal belgisi */}
			<path
				d='M56 76 H76 L104 52 V126 L76 102 H56 Z'
				fill='none'
				stroke='#111111'
				strokeWidth='6'
				strokeLinejoin='round'
			/>
			<path
				d='M116 74 C124 82 124 96 116 104 M126 62 C140 76 140 102 126 116'
				fill='none'
				stroke='#111111'
				strokeWidth='5.5'
				strokeLinecap='round'
			/>
		</svg>
	);
}

const css = `
.pl-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background: #FFFEFA;
  opacity: 1;
  transition: opacity 280ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: auto;
}

.pl-overlay--fade {
  opacity: 0;
  pointer-events: none;
}

.pl-stage {
  position: relative;
  width: 300px;
  height: 260px;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.pl-slot {
  position: absolute;
  display: grid;
  place-items: center;
  transform: translate(var(--pl-x), var(--pl-y)) rotate(var(--pl-rot));
  will-change: transform;
}

.pl-sticker {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  animation: pl-slap 380ms cubic-bezier(0.18, 0.9, 0.25, 1) both;
}

.pl-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

@keyframes pl-slap {
  0% {
    opacity: 0.9;
    clip-path: inset(0% 100% 0% 0%);
    transform: rotateY(-34deg) translateX(-14px) scale(1.08);
    filter: drop-shadow(-14px 16px 18px rgba(17, 17, 17, 0.24));
  }
  58% {
    opacity: 1;
    clip-path: inset(0% 0% 0% 0%);
    transform: rotateY(4deg) translateX(0) scale(1.02);
    filter: drop-shadow(0px 10px 14px rgba(17, 17, 17, 0.16));
  }
  100% {
    opacity: 1;
    clip-path: inset(0% 0% 0% 0%);
    transform: rotateY(0deg) translateX(0) scale(1);
    filter: drop-shadow(0px 4px 10px rgba(17, 17, 17, 0.12));
  }
}

@media (max-width: 520px) {
  .pl-stage {
    transform: scale(0.82);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pl-sticker {
    animation: none;
  }
}
`;
