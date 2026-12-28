import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SECTIONS } from '../data/sections';

const SPRING = { type: 'spring', stiffness: 280, damping: 28 };

export default function SectionNav({ name = 'YUSUF KHAMDAMOV' }) {
	const { pathname } = useLocation();
	const active = SECTIONS.find(s => s.path === pathname) || SECTIONS[0];

	return (
		<nav className='sticky top-0 z-40 w-full bg-[#f4f4f4]/95 backdrop-blur-sm'>
			<div className='mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-4 py-3 md:gap-5 md:px-10'>
				{/* Uyga qaytish tugmasi — foni aktiv sahifa rangida */}
				<Link
					to='/'
					style={{ backgroundColor: active.color }}
					className='rounded-full px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] text-[#111111] uppercase transition-[background-color,transform] duration-300 hover:-translate-y-0.5'
				>
					{name}
				</Link>

				{/* 4 ta bo'lim tabi */}
				<div className='flex flex-wrap items-center gap-2 md:gap-3.5'>
					{SECTIONS.map(s => {
						const isActive = s.path === pathname;

						return (
							<Link key={s.id} to={s.path} className='group relative flex items-center'>
								{isActive ? (
									<motion.span
										layoutId={`nav-pill-${s.id}`}
										transition={SPRING}
										className='px-2 py-1 font-mono text-2xl font-medium tracking-[0.06em] text-[#111111] uppercase md:text-[28px]'
									>
										<motion.span layout='position'>{s.title}</motion.span>
									</motion.span>
								) : (
									<motion.span
										layoutId={`nav-pill-${s.id}`}
										transition={SPRING}
										style={{
											backgroundColor: s.color,
											clipPath: 'polygon(0 0, 100% 0, 92% 100%, 8% 100%)',
										}}
										className='relative inline-flex items-center gap-1.5 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase transition-transform duration-200 group-hover:translate-y-0.5 md:px-5'
									>
										<motion.span layout='position' className='opacity-80'>
											{s.num}
										</motion.span>
										<motion.span layout='position' className='relative'>
											{s.title}
											<span className='absolute left-0 top-1/2 h-[2px] w-full origin-left -translate-y-1/2 scale-x-0 bg-[#111111] transition-transform duration-200 group-hover:scale-x-100' />
										</motion.span>
									</motion.span>
								)}
							</Link>
						);
					})}
				</div>
			</div>
		</nav>
	);
}
