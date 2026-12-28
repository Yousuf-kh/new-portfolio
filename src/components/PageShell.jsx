import React from 'react';
import { motion } from 'framer-motion';

export default function PageShell({ children }) {
	return (
		<motion.main
			initial={{ opacity: 0, y: 22 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -12 }}
			transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
			className='relative mx-auto min-h-[calc(100vh-64px)] max-w-[1440px] px-5 pt-8 pb-16 md:px-10 md:pt-14'
		>
			{children}

			{/* Videodagi o'ng vertikal yozuv */}
			<span
				style={{ writingMode: 'vertical-rl' }}
				className='fixed bottom-8 right-3 hidden font-mono text-[10px] tracking-[0.25em] text-[#111111]/60 uppercase lg:block'
			>
				2027 . VER . 02
			</span>
		</motion.main>
	);
}
