import React from 'react';
import PageShell from '../components/PageShell';
import { ScrambleHeading } from '../components/ScrambleHeading';

const ITEMS = [
	{ year: '2026', title: 'ONLINE CHESS APP', stack: 'REACT / SUPABASE / VERCEL' },
	{ year: '2026', title: 'HUMO ARENA 3D', stack: 'NEXT.JS / R3F / EXPRESS' },
	{ year: '2026', title: 'PORTFOLIO SYSTEM', stack: 'REACT / TAILWIND / MOTION' },
];

export default function ArchivePage() {
	return (
		<PageShell>
			<div className='mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
				<ScrambleHeading text='ARCHIVE' className='text-4xl font-medium md:text-6xl' />
				<p className='max-w-sm font-mono text-xs leading-relaxed text-[#111111]/80'>
					Eksperimentlar, prototiplar va avvalgi ishlar ro‘yxati.
				</p>
			</div>

			<div className='divide-y divide-[#111111] border-y border-[#111111]'>
				{ITEMS.map(item => (
					<div
						key={item.title}
						className='flex flex-col justify-between gap-2 py-5 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:bg-[#FFF1A8]/50 sm:flex-row sm:items-center sm:px-3'
					>
						<div className='flex items-center gap-6'>
							<span className='opacity-60'>{item.year}</span>
							<span className='text-sm font-bold'>{item.title}</span>
						</div>
						<span className='opacity-70'>{item.stack}</span>
					</div>
				))}
			</div>
		</PageShell>
	);
}
