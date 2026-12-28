import React from 'react';
import PageShell from '../components/PageShell';
import { ScrambleHeading } from '../components/ScrambleHeading';

const STACK = [
	'REACT / NEXT.JS',
	'TAILWIND CSS',
	'NODE.JS / EXPRESS',
	'MONGODB / SUPABASE',
	'FRAMER MOTION / GSAP',
];

export default function AboutPage() {
	return (
		<PageShell>
			<div className='mb-10'>
				<ScrambleHeading text='ABOUT' className='text-4xl font-medium md:text-6xl' />
			</div>

			<div className='grid gap-8 md:grid-cols-12'>
				<div className='md:col-span-7'>
					<p className='max-w-xl font-mono text-sm leading-relaxed text-[#111111]/85'>
						Men Yusuf Khamdamov — Toshkentda ishlovchi Full-Stack dasturchi va dasturlash mentori.
						Asosiy e’tiborim — toza interfeys, tushunarli arxitektura va amaliy web tizimlar
						qurishga qaratilgan.
					</p>
				</div>

				<div className='border border-[#111111] bg-[#C9E7F8]/45 p-5 md:col-span-5'>
					<div className='mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase'>
						STACK
					</div>
					<ul className='space-y-2 font-mono text-xs tracking-[0.1em] uppercase'>
						{STACK.map(item => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
			</div>
		</PageShell>
	);
}
