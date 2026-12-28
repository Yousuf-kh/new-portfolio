import React from 'react';
import PageShell from '../components/PageShell';
import { ScrambleHeading } from '../components/ScrambleHeading';

const PROJECTS = [
	{ title: 'PORTFOLIO SYSTEM', tag: 'REACT / MOTION', img: '/work-1.jpg' },
	{ title: 'HUMO ARENA 3D', tag: 'NEXT.JS / THREE.JS', img: '/work-2.jpg' },
];

export default function WorkPage() {
	return (
		<PageShell>
			<div className='mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end'>
				<ScrambleHeading className='text-4xl font-medium md:text-6xl' text='SELECTED WORK' />
				<p className='max-w-sm font-mono text-xs leading-relaxed text-[#111111]/80'>
					Tanlangan loyihalar: web tizimlar, interaktiv interfeyslar va g‘oyadan tayyor
					mahsulotgacha bo‘lgan ishlar.
				</p>
			</div>

			<div className='grid gap-6 md:grid-cols-2'>
				{PROJECTS.map(p => (
					<article key={p.title} className='group cursor-pointer'>
						<div className='overflow-hidden rounded-3xl bg-neutral-200'>
							<div className='flex aspect-[16/10] items-center justify-center font-mono text-xs text-neutral-500 transition-transform duration-500 group-hover:scale-105'>
								{p.title}
							</div>
						</div>
						<div className='mt-3 flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase'>
							<span>{p.title}</span>
							<span className='opacity-65'>{p.tag}</span>
						</div>
					</article>
				))}
			</div>
		</PageShell>
	);
}
