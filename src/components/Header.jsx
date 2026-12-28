import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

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

export default function Header({
	name = 'Yusuf Khamdamov',
	onIndexClick,
}) {
	const { t } = useTranslation();
	const mobileLines = t('header.mobileLines', { returnObjects: true });

	return (
		<header className='w-full border-b border-[#111111] bg-[#f4f4f4] text-[#111111]'>
			<div className='mx-auto flex min-h-[68px] max-w-[1440px] flex-nowrap items-center justify-between gap-2 px-3.5 py-3 md:min-h-[84px] md:gap-4 md:px-10'>
				{/* Chap qism: Ism (+ desktop tavsif) */}
				<div className='flex min-w-0 items-center md:gap-7'>
					<a
						href='#top'
						className='whitespace-nowrap text-[14px] font-medium tracking-[0.04em] uppercase sm:text-xl md:text-[26px] md:tracking-[0.08em] lg:text-[34px]'
					>
						<ScrambleText text={name.toUpperCase()} />
					</a>

					{/* Desktop 2 qatorli tavsif */}
					<div className='hidden font-mono text-xs leading-[1.25] tracking-[0.18em] text-[#111111] uppercase md:block'>
						<div>{t('header.subtitleTop')}</div>
						<div>{t('header.subtitleBottom')}</div>
					</div>
				</div>

				{/* Mobil: o'ngda 3 qatorli yozuv */}
				<div className='flex shrink-0 items-center gap-2.5 md:hidden'>
					<div className='text-right font-mono text-[8px] leading-[1.25] tracking-[0.1em] text-[#111111] uppercase sm:text-[10px]'>
						{mobileLines.map(line => (
							<div key={line}>{line}</div>
						))}
					</div>
					<LanguageSwitcher />
				</div>

				{/* Desktop: o'ngda Portfolio Index */}
				<div className='hidden items-center gap-3.5 md:flex'>
					<LanguageSwitcher />
					<button
						type='button'
						onClick={onIndexClick}
						className='rounded-xl border border-[#111111] bg-[#f4f4f4] px-3 py-2 text-center font-mono text-[9px] leading-[1.3] tracking-[0.08em] text-[#111111] uppercase shadow-[0_2px_0_#111111] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white active:translate-y-0 active:shadow-none lg:px-5 lg:py-2.5 lg:text-[11px] lg:tracking-[0.2em]'
					>
						<div>{t('header.indexTop')}</div>
						<div>{t('header.indexBottom')}</div>
					</button>
				</div>
			</div>
		</header>
	);
}
