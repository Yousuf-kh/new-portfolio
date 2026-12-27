import React, { useState } from 'react';

const SECTIONS = [
	{
		id: 'work',
		num: '01',
		label: 'WORK',
		href: '#work',
		bandColor: '#ff7a4d',
		tagBg: '#9aa5d9',
		align: 'left',
		badge: 'starburst',
		badgeColor: '#c8b8ff',
		cardTitle: 'SELECTED SYSTEMS',
		cardMeta: 'UI / MOTION / 3D',
	},
	{
		id: 'archive',
		num: '02',
		label: 'ARCHIVE',
		href: '#archive',
		bandColor: '#fff1a8',
		tagBg: '#ff7a4d',
		align: 'right',
		badge: 'recycle',
		badgeColor: '#ff7a4d',
		cardTitle: 'EXPERIMENTS',
		cardMeta: '2024 — 2026',
	},
	{
		id: 'about',
		num: '03',
		label: 'ABOUT',
		href: '#about',
		bandColor: '#c9e7f8',
		tagBg: '#9ef08a',
		align: 'left',
		badge: 'geometry',
		badgeColor: '#9ef08a',
		cardTitle: 'YUSUF KHAMDAMOV',
		cardMeta: 'FULL-STACK & MENTOR',
	},
	{
		id: 'contact',
		num: '04',
		label: 'CONTACT',
		href: '#contact',
		bandColor: '#f9cddc',
		tagBg: '#b8e6f0',
		align: 'right',
		badge: 'faces',
		badgeColor: '#b8e6f0',
		cardTitle: 'GET IN TOUCH',
		cardMeta: 'TASHKENT / REMOTE',
	},
];

function WaveBadge({ type, color }) {
	const points = Array.from({ length: 28 }, (_, i) => {
		const angle = (i * Math.PI * 2) / 28;
		const r = i % 2 === 0 ? 46 : 36;
		return `${(50 + r * Math.cos(angle)).toFixed(1)},${(50 + r * Math.sin(angle)).toFixed(1)}`;
	}).join(' ');

	return (
		<div className='relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24'>
			<svg
				viewBox='0 0 100 100'
				className='h-full w-full overflow-visible transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105'
			>
				<polygon points={points} fill={color} stroke='#111111' strokeWidth='3' />
			</svg>

			{type === 'starburst' && (
				<svg viewBox='0 0 48 48' className='absolute h-9 w-9 stroke-[#111111]' strokeWidth='2.5'>
					<path d='M24 6v36M6 24h36M11 11l26 26M37 11L11 37' />
				</svg>
			)}

			{type === 'recycle' && (
				<svg
					viewBox='0 0 24 24'
					className='absolute h-8 w-8 fill-none stroke-[#111111]'
					strokeWidth='2'
				>
					<path d='M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5' />
					<path d='M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12' />
					<path d='m14 16-3 3 3 3' />
					<path d='M8.293 13.596 7.196 9.5 3.1 10.569' />
					<path d='m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843' />
					<path d='m13.378 9.633 4.096 1.098 1.097-4.096' />
				</svg>
			)}

			{type === 'geometry' && (
				<span className='absolute font-mono text-[10px] font-bold tracking-tight text-[#111111]'>
					GEO
				</span>
			)}

			{type === 'faces' && (
				<svg
					viewBox='0 0 48 48'
					className='absolute h-10 w-10 fill-none stroke-[#111111]'
					strokeWidth='2.2'
				>
					<circle cx='19' cy='23' r='8' />
					<circle cx='29' cy='26' r='8' />
				</svg>
			)}
		</div>
	);
}

function EditorialPreview({ item, active }) {
	if (item.id === 'work') {
		return (
			<div className='relative flex items-center gap-3'>
				<div className='w-28 -rotate-2 border border-[#111111] bg-white p-2 shadow-[4px_4px_0_#111111] sm:w-36'>
					<div className='h-14 border border-[#111111] bg-[#eef1f6] p-1.5 font-mono text-[9px] leading-tight text-[#111111]'>
						<div className='font-bold'>CASE 01</div>
						<div className='mt-1 opacity-75'>INTERACTIVE UI</div>
					</div>
					<div className='mt-1.5 flex items-center justify-between font-mono text-[9px] uppercase'>
						<span>{item.cardTitle}</span>
						<span>↗</span>
					</div>
				</div>
				<div className='hidden h-14 w-14 items-center justify-center rounded-full border border-[#111111] bg-white font-mono text-[10px] sm:flex'>
					WEB
				</div>
			</div>
		);
	}

	if (item.id === 'archive') {
		return (
			<div className='flex items-center gap-2.5'>
				<div className='w-32 rotate-1 border border-[#111111] bg-white px-3 py-2 font-mono text-[10px] shadow-[4px_4px_0_#111111] sm:w-40'>
					<div className='border-b border-dashed border-[#111111] pb-1 font-bold'>INDEX // LOG</div>
					<div className='mt-1.5 flex justify-between text-[9px]'>
						<span>{item.cardMeta}</span>
						<span>{active ? 'OPEN' : 'READY'}</span>
					</div>
				</div>
			</div>
		);
	}

	if (item.id === 'about') {
		return (
			<div className='flex items-center gap-3'>
				<div className='flex h-24 w-20 -rotate-2 flex-col justify-between border border-[#111111] bg-[#f6f1df] p-1.5 shadow-[4px_4px_0_#111111] sm:h-28 sm:w-24'>
					<div className='flex flex-1 items-center justify-center border border-[#111111] bg-[#dcdcdc] font-mono text-xs font-bold'>
						YK
					</div>
					<div className='mt-1 truncate font-mono text-[8px] uppercase'>{item.cardMeta}</div>
				</div>
			</div>
		);
	}

	return (
		<div className='flex items-center gap-3'>
			<div className='flex h-20 w-20 rotate-2 flex-col items-center justify-center border-2 border-dashed border-[#111111] bg-white font-mono text-[9px] shadow-[3px_3px_0_#111111]'>
				<span className='font-bold'>DM</span>
				<span className='opacity-70'>2027</span>
			</div>
			<div className='border border-[#111111] bg-white px-3 py-2 font-mono text-[10px] shadow-[3px_3px_0_#111111]'>
				<div className='font-bold'>{item.cardTitle}</div>
				<div className='text-[9px] opacity-75'>{item.cardMeta}</div>
			</div>
		</div>
	);
}

export default function Hero({ locationLabel = 'TASHKENT - UZBEKISTAN', onSelectSection }) {
	const [hoveredId, setHoveredId] = useState(null);

	return (
		<section className='relative w-full overflow-hidden border-b border-[#111111] bg-[#f3f3f3] text-[#111111]'>
			{/* 4 ta rangli qatlamli indekslangan navigatsiya */}
			<div className='relative mx-auto flex min-h-[540px] max-w-[1440px] flex-col justify-between py-6 md:min-h-[620px] md:py-10'>
				<div className='flex flex-col'>
					{SECTIONS.map((item, idx) => {
						const isRight = item.align === 'right';
						const isHovered = hoveredId === item.id;

						return (
							<a
								key={item.id}
								href={item.href}
								onClick={() => onSelectSection?.(item.id)}
								onMouseEnter={() => setHoveredId(item.id)}
								onMouseLeave={() => setHoveredId(null)}
								style={{ backgroundColor: item.bandColor }}
								className={`group relative flex w-full flex-wrap items-center justify-between gap-6 px-6 py-5 transition-all duration-300 md:px-14 md:py-6 ${
									idx === 0 ? 'rounded-tl-[44px] md:rounded-tl-[64px]' : ''
								} ${
									isRight
										? 'rounded-tr-[44px] md:justify-end md:gap-12 md:rounded-tr-[64px]'
										: 'rounded-tr-[32px] md:justify-start md:gap-10 md:rounded-tr-[48px]'
								} ${isHovered ? 'brightness-[1.02]' : ''}`}
							>
								{/* Chap blok: Raqam + Sarlavha */}
								<div
									className={`flex items-center gap-4 sm:gap-6 ${
										isRight ? 'md:order-2' : 'md:order-1'
									}`}
								>
									<span
										style={{ backgroundColor: item.tagBg }}
										className='px-2 py-0.5 font-mono text-2xl font-medium tracking-tight text-[#111111] transition-transform duration-200 group-hover:-translate-y-0.5 sm:text-4xl md:text-[42px]'
									>
										{item.num}
									</span>

									<h2 className='font-mono text-3xl font-medium tracking-[0.12em] text-[#111111] uppercase transition-transform duration-200 group-hover:translate-x-1.5 sm:text-5xl md:text-[52px]'>
										{item.label}
									</h2>
								</div>

								{/* Badge + Mini editorial karta */}
								<div
									className={`flex items-center gap-4 transition-transform duration-300 group-hover:-translate-y-1 ${
										isRight ? 'md:order-1' : 'md:order-2'
									}`}
								>
									<WaveBadge type={item.badge} color={item.badgeColor} />
									<EditorialPreview item={item} active={isHovered} />
								</div>
							</a>
						);
					})}
				</div>

				{/* Pastki chap manzil yozuvi */}
				<div className='mt-6 flex items-center justify-between px-6 font-mono text-[11px] tracking-[0.22em] text-[#111111] uppercase md:px-14'>
					<span>{locationLabel}</span>
					<span className='hidden opacity-60 sm:inline'>INDEX 01 — 04 / HOVER TO INSPECT</span>
				</div>
			</div>
		</section>
	);
}
