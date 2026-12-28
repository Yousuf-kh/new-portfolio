import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ScrambleHeading } from '../components/ScrambleHeading';
import Seo from '../components/Seo';
import { getPageSeo } from '../data/seo';

const EASE = [0.22, 1, 0.36, 1];

export default function AboutPage({ photoSrc = '/me.jpeg', resumeUrl = '/resume.pdf' }) {
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const [imgFailed, setImgFailed] = useState(false);
	const [underlineDrawn, setUnderlineDrawn] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setUnderlineDrawn(true), 500);
		return () => clearTimeout(timer);
	}, []);

	return (
		<main className='ab-page'>
			<Seo {...getPageSeo('about', lang)} />
			<style>{css}</style>

			{/* Qo'lda chizilgan effekt uchun yashirin SVG filtr */}
			<svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
				<filter id='ab-rough' x='-5%' y='-20%' width='110%' height='140%'>
					<feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='2' result='noise' />
					<feDisplacementMap
						in='SourceGraphic'
						in2='noise'
						scale='2.1'
						xChannelSelector='R'
						yChannelSelector='G'
					/>
				</filter>
			</svg>

			<div className='ab-container'>
				{/* CHAP USTUN: Foto kollaj */}
				<motion.div
					className='ab-collage-wrap'
					initial={{ opacity: 0, y: 20, rotate: -1 }}
					animate={{ opacity: 1, y: 0, rotate: 0 }}
					transition={{ duration: 0.45, ease: EASE }}
				>
					<div className='ab-collage'>
						{/* Qog'oz asos */}
						<div className='ab-paper'>
							<div className='ab-paper__crease' aria-hidden='true' />
							<div className='ab-paper__note' aria-hidden='true'>
								Yusuf Khamdamov
							</div>
							<div className='ab-paper__side-note' aria-hidden='true'>
								TSK // 26
							</div>

							{/* Oq-qora distressed portret */}
							<div className='ab-photo-frame'>
								{!imgFailed ? (
									<img
										src={photoSrc}
										alt={t('about.photoAlt')}
										className='ab-photo'
										onError={() => setImgFailed(true)}
									/>
								) : (
									<div
										className='ab-photo ab-photo--fallback'
										aria-label={t('about.photoAlt')}
									>
										<span>YK</span>
									</div>
								)}

								{/* Plyonka tirnalishlari / chang effekti */}
								<svg
									viewBox='0 0 260 310'
									preserveAspectRatio='none'
									className='ab-photo-scratches'
									aria-hidden='true'
								>
									<path d='M-4 28 Q90 20 264 12' />
									<path d='M-4 292 Q110 286 264 278' />
									<path d='M18 0 L24 310' opacity='0.35' />
									<path d='M210 10 L195 140' opacity='0.4' />
									<path d='M40 160 L120 142' opacity='0.45' />
									<path d='M150 220 L250 198' opacity='0.35' />
									<circle cx='52' cy='72' r='1.4' fill='#FFFFFF' opacity='0.65' />
									<circle cx='188' cy='96' r='1.1' fill='#FFFFFF' opacity='0.55' />
									<circle cx='76' cy='240' r='1.3' fill='#FFFFFF' opacity='0.5' />
									<circle cx='222' cy='256' r='1' fill='#FFFFFF' opacity='0.6' />
									<circle cx='132' cy='40' r='1' fill='#FFFFFF' opacity='0.45' />
								</svg>
							</div>
						</div>

						{/* Yuqoridagi g'ijimlangan skotch */}
						<div className='ab-tape' aria-hidden='true'>
							<div className='ab-tape__fold' />
						</div>

						{/* O'ngdagi metall skrepka */}
						<svg viewBox='0 0 112 44' className='ab-paperclip' aria-hidden='true'>
							<path
								d='M36 9 L90 9 A13 13 0 0 1 90 35 L18 35 A10.5 10.5 0 0 1 18 14 L78 14 A6.5 6.5 0 0 1 78 27 L32 27'
								fill='none'
								stroke='rgba(17,17,17,0.22)'
								strokeWidth='3.4'
								strokeLinecap='round'
								transform='translate(2, 2.5)'
							/>
							<path
								d='M36 9 L90 9 A13 13 0 0 1 90 35 L18 35 A10.5 10.5 0 0 1 18 14 L78 14 A6.5 6.5 0 0 1 78 27 L32 27'
								fill='none'
								stroke='#8F8A7B'
								strokeWidth='2.8'
								strokeLinecap='round'
							/>
							<path
								d='M36 8.3 L90 8.3 A13 13 0 0 1 90 34.3 L18 34.3 A10.5 10.5 0 0 1 18 13.3 L78 13.3 A6.5 6.5 0 0 1 78 26.3 L32 26.3'
								fill='none'
								stroke='#D9D5C7'
								strokeWidth='0.9'
								strokeLinecap='round'
								opacity='0.85'
							/>
						</svg>

						{/* Pastki chapdagi piksel doira stiker */}
						<svg
							viewBox='0 0 16 16'
							shapeRendering='crispEdges'
							className='ab-pixel-ring'
							aria-hidden='true'
						>
							{/* Tashqi qora chegara */}
							<rect x='5' y='1' width='6' height='1' fill='#111111' />
							<rect x='5' y='14' width='6' height='1' fill='#111111' />
							<rect x='3' y='2' width='10' height='1' fill='#111111' />
							<rect x='3' y='13' width='10' height='1' fill='#111111' />
							<rect x='2' y='3' width='12' height='2' fill='#111111' />
							<rect x='2' y='11' width='12' height='2' fill='#111111' />
							<rect x='1' y='5' width='14' height='6' fill='#111111' />
							{/* Moviy ichki qatlam */}
							<rect x='5' y='2' width='6' height='1' fill='#A6DCFA' />
							<rect x='5' y='13' width='6' height='1' fill='#A6DCFA' />
							<rect x='3' y='3' width='10' height='2' fill='#A6DCFA' />
							<rect x='3' y='11' width='10' height='2' fill='#A6DCFA' />
							<rect x='2' y='5' width='12' height='6' fill='#A6DCFA' />
							{/* Ichki qora chegara */}
							<rect x='6' y='4' width='4' height='1' fill='#111111' />
							<rect x='6' y='11' width='4' height='1' fill='#111111' />
							<rect x='5' y='5' width='6' height='1' fill='#111111' />
							<rect x='5' y='10' width='6' height='1' fill='#111111' />
							<rect x='4' y='6' width='8' height='4' fill='#111111' />
							{/* O'rtasi bo'sh */}
							<rect x='6' y='5' width='4' height='1' fill='#FFFEFA' />
							<rect x='6' y='10' width='4' height='1' fill='#FFFEFA' />
							<rect x='5' y='6' width='6' height='4' fill='#FFFEFA' />
						</svg>

						{/* Pastki o'ngdagi sariq stiker */}
						<div className='ab-yellow-badge' aria-hidden='true'>
							<svg viewBox='0 0 60 60' className='ab-yellow-badge__svg'>
								<rect
									x='4'
									y='4'
									width='52'
									height='52'
									rx='11'
									fill='#FFF2A0'
									stroke='#111111'
									strokeWidth='2.4'
								/>
								{/* Stiker burchak strelkalari */}
								<path
									d='M17 20 C17 15 21 13 28 13 L39 13'
									fill='none'
									stroke='#111111'
									strokeWidth='2.5'
									strokeLinecap='round'
								/>
								<path
									d='M36 9 L41 13 L36 17'
									fill='none'
									stroke='#111111'
									strokeWidth='2.3'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<path
									d='M43 40 C43 45 39 47 32 47 L21 47'
									fill='none'
									stroke='#111111'
									strokeWidth='2.5'
									strokeLinecap='round'
								/>
								<path
									d='M24 43 L19 47 L24 51'
									fill='none'
									stroke='#111111'
									strokeWidth='2.3'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<text
									x='30'
									y='35'
									textAnchor='middle'
									fill='#111111'
									fontFamily='Space Mono, monospace'
									fontWeight='700'
									fontSize='15'
								>
									&lt;/&gt;
								</text>
							</svg>
							<span className='ab-ink-dots' />
						</div>

						{/* Pastki o'rtadagi marker zig-zag shtrix */}
						<svg viewBox='0 0 120 34' className='ab-zigzag' aria-hidden='true'>
							<path
								d='M6 15 L14 27 L23 9 L31 27 L40 9 L49 27 L58 8 L67 26 L76 9 L85 26 L94 9 L103 26 L112 11 L116 22'
								fill='none'
								stroke='#636B9C'
								strokeWidth='4.4'
								strokeLinecap='round'
								strokeLinejoin='round'
								filter='url(#ab-rough)'
							/>
						</svg>
					</div>
				</motion.div>

				{/* O'NG USTUN: Matn va havolalar */}
				<motion.div
					className='ab-content'
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
				>
					<div className='ab-heading-wrap'>
						<ScrambleHeading text={t('about.heading')} className='ab-heading' />
						<svg
							viewBox='0 0 360 22'
							preserveAspectRatio='none'
							className={`ab-underline${underlineDrawn ? ' ab-underline--drawn' : ''}`}
							aria-hidden='true'
						>
							<g filter='url(#ab-rough)'>
								<path
									d='M3 11 C88 14, 198 8, 357 11'
									pathLength='1'
									fill='none'
									stroke='#111111'
									strokeWidth='6'
									strokeLinecap='round'
								/>
								<path
									d='M8 15 C120 12, 240 16, 350 14'
									pathLength='1'
									fill='none'
									stroke='#111111'
									strokeWidth='2.4'
									strokeLinecap='round'
									opacity='0.55'
								/>
							</g>
						</svg>
					</div>

					<p className='ab-bio'>
						{t('about.bioLead')}
						<span className='ab-mark'>{t('about.bioWeb')}</span>
						{t('about.bioMiddle')}
						<span className='ab-mark'>{t('about.bioIdeas')}</span>
						{t('about.bioAfterIdeas')}
						<span className='ab-box'>
							{t('about.bioInteractions')}
							<svg
								viewBox='0 0 210 38'
								preserveAspectRatio='none'
								className='ab-box__svg'
								aria-hidden='true'
							>
								<path
									d='M9 5 C62 2, 146 3, 200 6 C207 7, 208 29, 201 32 C142 35, 58 34, 10 31 C2 29, 2 8, 9 5 Z'
									fill='none'
									stroke='#111111'
									strokeWidth='1.9'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
								<path
									d='M14 4 L44 3'
									fill='none'
									stroke='#111111'
									strokeWidth='1.2'
									strokeLinecap='round'
									opacity='0.65'
								/>
							</svg>
						</span>
						{t('about.bioTail')}
					</p>

					{/* O'ng tarafdagi kichik qo'lyozma skech */}
					<div className='ab-doodle-row' aria-hidden='true'>
						<div className='ab-doodle-text'>
							<span>{t('about.explore')}</span>
							<svg viewBox='0 0 110 18' className='ab-doodle-swoosh'>
								<path
									d='M4 13 Q42 5 104 11'
									fill='none'
									stroke='#5E5D58'
									strokeWidth='1.1'
									strokeLinecap='round'
								/>
							</svg>
						</div>
						<svg viewBox='0 0 58 36' className='ab-scribble-mini'>
							<path
								d='M6 26 L16 8 L14 29 L24 10 L21 30 L33 11 L29 28 L42 12 L37 26 L52 17'
								fill='none'
								stroke='#5E5D58'
								strokeWidth='1'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
						</svg>
					</div>

					{/* Asosiy havolalar */}
					<div className='ab-links'>
						<Link to='/contact' className='ab-link'>
							<span>{t('about.getInTouch')}</span>
							<ArrowUpRight />
						</Link>
						<Link to='/work' className='ab-link'>
							<span>{t('about.viewWork')}</span>
							<ArrowUpRight />
						</Link>
						<a href={resumeUrl} target='_blank' rel='noopener noreferrer' className='ab-link'>
							<span>{t('about.resume')}</span>
							<ArrowUpRight />
						</a>
					</div>

					{/* Pastki qiya lavanda oval stiker */}
					<div className='ab-badge-row'>
						<div className='ab-lavender-pill' title={t('about.badgeTitle')}>
							{/* Doira ichidagi T */}
							<span className='ab-pill-icon ab-pill-icon--circle' aria-hidden='true'>
								T
							</span>
							{/* Kofe ikonka */}
							<svg viewBox='0 0 20 20' className='ab-pill-svg' aria-hidden='true'>
								<path
									d='M6 3 C6 4.5 7 4.5 7 6 M10 2.5 C10 4 11 4 11 5.5'
									fill='none'
									stroke='#111111'
									strokeWidth='1.2'
									strokeLinecap='round'
								/>
								<path
									d='M3.5 8 H13.5 V12.5 C13.5 14.8 11.7 16.5 9.5 16.5 H7.5 C5.3 16.5 3.5 14.8 3.5 12.5 Z'
									fill='#111111'
								/>
								<path
									d='M13.5 9 H15.2 C16.3 9 17 9.7 17 10.8 C17 11.9 16.3 12.6 15.2 12.6 H13.5'
									fill='none'
									stroke='#111111'
									strokeWidth='1.4'
								/>
							</svg>
							{/* Yo'nalish belgisi */}
							<svg viewBox='0 0 18 18' className='ab-pill-svg ab-pill-svg--sm' aria-hidden='true'>
								<rect x='2' y='2' width='14' height='14' rx='2.5' fill='#111111' />
								<path
									d='M6 12 L12 6 M7.5 6 H12 V10.5'
									fill='none'
									stroke='#A4AEFA'
									strokeWidth='1.8'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
							</svg>
						</div>
					</div>
				</motion.div>
			</div>
		</main>
	);
}

function ArrowUpRight() {
	return (
		<svg viewBox='0 0 14 14' className='ab-link__arrow' aria-hidden='true'>
			<path
				d='M3 11 L11 3 M5 3 H11 V9'
				fill='none'
				stroke='currentColor'
				strokeWidth='1.6'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Space+Mono:wght@400;700&display=swap");

.ab-page {
  position: relative;
  min-height: calc(100vh - 70px);
  width: 100%;
  overflow-x: clip;
  background-color: #FFFEFA;
  background-image:
    linear-gradient(to right, rgba(17, 17, 17, 0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(17, 17, 17, 0.045) 1px, transparent 1px);
  background-size: 168px 168px;
  color: #111111;
  font-family: "Space Mono", ui-monospace, SFMono-Regular, monospace;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 56px 24px 88px;
  box-sizing: border-box;
}

.ab-container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(290px, 410px) minmax(320px, 520px);
  align-items: center;
  justify-content: center;
  gap: 72px;
}

/* ---------- CHAP KOLLAJ ---------- */
.ab-collage-wrap {
  display: flex;
  justify-content: center;
}

.ab-collage {
  position: relative;
  width: 304px;
  padding-top: 26px;
}

.ab-paper {
  position: relative;
  width: 282px;
  min-height: 368px;
  margin: 0 auto;
  padding: 58px 28px 44px;
  box-sizing: border-box;
  background: linear-gradient(155deg, #ECEBE8 0%, #E3E2DD 52%, #DCDAD4 100%);
  box-shadow:
    0 18px 34px -18px rgba(17, 17, 17, 0.28),
    0 2px 6px rgba(17, 17, 17, 0.06),
    inset 0 0 0 1px rgba(17, 17, 17, 0.04);
  overflow: visible;
}

/* Gorizontal bukilish chizig'i */
.ab-paper__crease {
  position: absolute;
  left: 0;
  right: 0;
  top: 52%;
  height: 18px;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.055) 48%,
    rgba(255, 255, 255, 0.35) 54%,
    rgba(255, 255, 255, 0) 100%
  );
  pointer-events: none;
  z-index: 3;
}

.ab-paper__note {
  position: absolute;
  top: 32px;
  left: 28px;
  font-family: "Caveat", cursive;
  font-size: 27px;
  font-weight: 600;
  color: rgba(17, 17, 17, 0.88);
  transform: rotate(-11deg);
  white-space: nowrap;
  z-index: 8;
  user-select: none;
}

.ab-paper__side-note {
  position: absolute;
  left: 10px;
  bottom: 92px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: "Caveat", cursive;
  font-size: 15px;
  color: rgba(17, 17, 17, 0.52);
  letter-spacing: 0.06em;
  user-select: none;
}

.ab-photo-frame {
  position: relative;
  z-index: 2;
  width: 222px;
  height: 264px;
  margin: 0 auto;
  transform: rotate(-2.8deg);
  background: #1A1A1A;
  box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ab-collage:hover .ab-photo-frame {
  transform: rotate(-0.8deg) scale(1.015);
}

.ab-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  filter: grayscale(100%) contrast(1.18) brightness(0.95);
}

.ab-photo--fallback {
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 35%, #3A3A3A 0%, #171717 100%);
  color: rgba(255, 254, 250, 0.85);
  font-size: 56px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.ab-photo-scratches {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mix-blend-mode: screen;
}
.ab-photo-scratches path {
  fill: none;
  stroke: rgba(255, 255, 255, 0.42);
  stroke-width: 1;
}

/* Yuqoridagi g'ijimlangan skotch */
.ab-tape {
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-48%) rotate(-3deg);
  width: 214px;
  height: 46px;
  background: linear-gradient(
    98deg,
    rgba(210, 206, 191, 0.72) 0%,
    rgba(229, 225, 212, 0.84) 36%,
    rgba(205, 200, 184, 0.76) 68%,
    rgba(224, 220, 206, 0.78) 100%
  );
  clip-path: polygon(
    1% 16%, 12% 10%, 30% 6%, 56% 0%, 74% 12%, 96% 8%, 99% 28%,
    97% 86%, 84% 94%, 66% 88%, 50% 96%, 24% 90%, 6% 96%, 2% 70%
  );
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.14));
  pointer-events: none;
  z-index: 6;
}
.ab-tape__fold {
  position: absolute;
  top: 0;
  right: 18px;
  width: 68px;
  height: 100%;
  background: linear-gradient(
    125deg,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(160, 154, 138, 0.25) 45%,
    rgba(255, 255, 255, 0.2) 70%,
    rgba(145, 139, 124, 0.2) 100%
  );
  transform: skewX(-18deg);
}

/* Skrepka */
.ab-paperclip {
  position: absolute;
  right: -24px;
  top: 196px;
  width: 108px;
  height: auto;
  transform: rotate(22deg);
  z-index: 7;
  pointer-events: none;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-collage:hover .ab-paperclip {
  transform: rotate(26deg) translate(2px, -2px);
}

/* Piksel doira */
.ab-pixel-ring {
  position: absolute;
  left: -4px;
  bottom: 2px;
  width: 34px;
  height: 34px;
  z-index: 7;
  pointer-events: none;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-collage:hover .ab-pixel-ring {
  transform: rotate(-12deg) scale(1.06);
}

/* Sariq stiker */
.ab-yellow-badge {
  position: absolute;
  right: -14px;
  bottom: 40px;
  width: 54px;
  height: 54px;
  transform: rotate(9deg);
  z-index: 8;
  pointer-events: none;
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-collage:hover .ab-yellow-badge {
  transform: rotate(15deg) translateY(-2px);
}
.ab-yellow-badge__svg {
  width: 100%;
  height: 100%;
  display: block;
  filter: drop-shadow(0 4px 6px rgba(17, 17, 17, 0.14));
}
.ab-ink-dots {
  position: absolute;
  right: -20px;
  bottom: -6px;
  width: 24px;
  height: 24px;
  background-image:
    radial-gradient(#111111 1.8px, transparent 1.9px),
    radial-gradient(#111111 1.2px, transparent 1.3px);
  background-size: 9px 9px, 14px 14px;
  background-position: 0 4px, 5px 0;
  opacity: 0.72;
}

/* Pastki marker zig-zag */
.ab-zigzag {
  position: absolute;
  right: 40px;
  bottom: -14px;
  width: 112px;
  height: auto;
  z-index: 7;
  pointer-events: none;
}

/* ---------- O'NG MATN ---------- */
.ab-content {
  max-width: 510px;
}

.ab-heading-wrap {
  position: relative;
  display: inline-block;
  margin-bottom: 42px;
}

.ab-heading {
  margin: 0;
  font-family: "Space Mono", ui-monospace, SFMono-Regular, monospace;
  font-size: clamp(2.5rem, 5.2vw, 3.85rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  color: #111111;
}

.ab-underline {
  display: block;
  width: calc(100% + 10px);
  height: 18px;
  margin: 2px 0 0 -4px;
  overflow: visible;
}

.ab-underline path {
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.01;
  opacity: 0;
  transition: stroke-dashoffset 0.45s ease, opacity 0.1s ease;
}

.ab-underline--drawn path {
  stroke-dashoffset: 0;
  opacity: 0.92;
}

.ab-underline--drawn path + path {
  opacity: 0.55;
  transition-delay: 0.25s;
}

.ab-bio {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  letter-spacing: -0.01em;
  color: #141414;
}

.ab-mark {
  display: inline;
  padding: 1px 4px;
  background: linear-gradient(
    104deg,
    rgba(255, 241, 140, 0) 0%,
    rgba(255, 241, 140, 0.92) 3%,
    rgba(255, 241, 140, 0.88) 96%,
    rgba(255, 241, 140, 0) 100%
  );
  border-radius: 3px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

.ab-box {
  position: relative;
  display: inline-block;
  padding: 0 4px;
  white-space: nowrap;
}
.ab-box__svg {
  position: absolute;
  inset: -3px -7px -2px -7px;
  width: calc(100% + 14px);
  height: calc(100% + 5px);
  pointer-events: none;
  overflow: visible;
}

/* Kichik qo'lyozma skech */
.ab-doodle-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 10px;
  padding-right: 12px;
  user-select: none;
}
.ab-doodle-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: "Caveat", cursive;
  font-size: 18px;
  color: #5E5D58;
  transform: rotate(-8deg);
}
.ab-doodle-swoosh {
  width: 78px;
  height: 14px;
  margin-top: -6px;
}
.ab-scribble-mini {
  width: 48px;
  height: 30px;
  opacity: 0.72;
}

/* Havolalar */
.ab-links {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 36px;
}

.ab-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
  transition: border-color 180ms ease, transform 180ms ease;
}
.ab-link:hover {
  border-bottom-color: #111111;
}
.ab-link__arrow {
  width: 12px;
  height: 12px;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-link:hover .ab-link__arrow {
  transform: translate(2px, -2px);
}

/* Lavanda oval stiker */
.ab-badge-row {
  margin-top: 38px;
  padding-left: 112px;
}

.ab-lavender-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 5px 14px;
  border-radius: 9999px;
  background: #A4AEFA;
  border: 1px dashed rgba(17, 17, 17, 0.38);
  transform: rotate(-8deg);
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ab-lavender-pill:hover {
  transform: rotate(-2deg) translateY(-2px);
}

.ab-pill-icon--circle {
  display: grid;
  place-items: center;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  border: 1.5px solid #111111;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}
.ab-pill-svg {
  width: 18px;
  height: 18px;
  display: block;
}
.ab-pill-svg--sm {
  width: 15px;
  height: 15px;
}

/* ---------- RESPONSIVE ---------- */
@media (max-width: 860px) {
  .ab-page {
    padding: 40px 20px 72px;
    background-size: 112px 112px;
  }
  .ab-container {
    grid-template-columns: 1fr;
    gap: 54px;
    justify-items: center;
  }
  .ab-content {
    width: 100%;
    max-width: 520px;
  }
  .ab-heading-wrap {
    margin-bottom: 30px;
  }
  .ab-badge-row {
    padding-left: 0;
  }
}

@media (max-width: 420px) {
  .ab-collage {
    transform: scale(0.9);
    transform-origin: center top;
  }
  .ab-box {
    white-space: normal;
  }
  .ab-links {
    gap: 16px 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-photo-frame,
  .ab-paperclip,
  .ab-pixel-ring,
  .ab-yellow-badge,
  .ab-link,
  .ab-link__arrow,
  .ab-lavender-pill {
    transition: none;
  }
}
`;
