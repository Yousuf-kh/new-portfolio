import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SECTIONS } from '../data/sections';

const TAB_TRANSITION = {
	layout: {
		duration: 0.42,
		ease: [0.22, 1, 0.36, 1],
	},
};

export default function Hero({ onSelectSection, skipReturnFlight = false }) {
	const { t } = useTranslation();
	const [layoutReady, setLayoutReady] = useState(!skipReturnFlight);

	useEffect(() => {
		if (layoutReady) return;
		const timer = setTimeout(() => setLayoutReady(true), 620);
		return () => clearTimeout(timer);
	}, [layoutReady]);

	return (
		<section className='yk-hero' aria-label={t('home.sectionsLabel')}>
			<style>{css}</style>

			<svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
				<filter id='yk-pencil' filterUnits='userSpaceOnUse' x='-10' y='-10' width='320' height='44'>
					<feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' result='noise' />
					<feDisplacementMap
						in='SourceGraphic'
						in2='noise'
						scale='3.5'
						xChannelSelector='R'
						yChannelSelector='G'
					/>
				</filter>
			</svg>

			<nav className='yk-folders'>
				{SECTIONS.map((s, i) => (
					<motion.div
						key={s.id}
						className={`yk-folder-slot yk-folder-slot--${s.side}`}
						style={{ '--i': i + 1 }}
						initial={skipReturnFlight ? { y: 42, opacity: 0 } : false}
						animate={{ y: 0, opacity: 1 }}
						transition={{
							duration: 0.42,
							delay: skipReturnFlight ? i * 0.055 : 0,
							ease: [0.22, 1, 0.36, 1],
						}}
					>
						<Link
							to={s.path}
							onClick={() => onSelectSection?.(s.id)}
							className={`yk-folder yk-folder--${s.side}`}
							style={{ '--c': s.color, '--tag': s.tagBg, '--badge': s.stickerBg }}
						>
							<span className='yk-folder__tab'>
								<motion.span
									layoutId={layoutReady ? `tab-bg-${s.id}` : undefined}
									transition={TAB_TRANSITION}
									style={{
										backgroundColor: s.color,
										borderTopLeftRadius: 32,
										borderTopRightRadius: 32,
									}}
									className='pointer-events-none absolute inset-0 z-0'
								/>

								<motion.span
									layoutId={layoutReady ? `tab-label-${s.id}` : undefined}
									layout={layoutReady ? 'position' : false}
									transition={TAB_TRANSITION}
									className='yk-folder__label relative z-10 inline-flex items-center'
								>
									<span className='yk-folder__num'>{s.num}</span>
									<span className='yk-folder__title'>
										{t(`sections.${s.id}.title`)}
										<svg
											className='yk-folder__pencil'
											viewBox='0 0 300 24'
											preserveAspectRatio='none'
											aria-hidden='true'
										>
											<g filter='url(#yk-pencil)'>
												<path pathLength='1' d='M5 13 C 70 8, 150 16, 295 9' />
												<path pathLength='1' d='M18 18 C 100 13, 190 19, 282 14' />
											</g>
										</svg>
									</span>
								</motion.span>
							</span>

							<span className='yk-folder__body'>
								<span className='yk-folder__sticker' aria-hidden='true'>
									{s.sticker}
								</span>
								<span className='yk-folder__card'>
									<span className='yk-folder__card-top'>{t(`sections.${s.id}.title`)}</span>
									<span className='yk-folder__card-meta'>{t(`sections.${s.id}.meta`)}</span>
								</span>
							</span>
						</Link>
					</motion.div>
				))}
			</nav>
		</section>
	);
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap");

.yk-hero {
  position: relative;
  overflow: clip;
  background: #F4F4F4;
  color: #111111;
  border-bottom: 1px solid #111111;
  font-family: "Space Mono", ui-monospace, SFMono-Regular, monospace;
}
body { margin: 0; display: block; }
#root { width: 100%; max-width: none; margin: 0; padding: 0; border: 0; }

.yk-hero { width: 100%; }
.yk-folders { padding: 92px 0 28px; }

.yk-folder-slot {
  position: relative;
  z-index: calc(10 + var(--i));
  height: 136px;
  margin-top: -16px;
}
.yk-folder-slot:first-child { margin-top: 0; }

.yk-folder {
  position: relative;
  display: block;
  height: 100%;
  background: var(--c);
  color: #111111;
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), filter 0.3s ease;
}

.yk-folder:hover,
.yk-folder:focus-visible {
  transform: translateY(-10px);
  filter: saturate(1.25) brightness(1.03);
  outline: none;
}

.yk-folder__tab {
  position: absolute;
  bottom: calc(100% - 1px);
  display: inline-flex;
  align-items: center;
  min-width: clamp(240px, 34%, 460px);
  height: 62px;
  padding: 12px 28px 6px;
  box-sizing: border-box;
  border-radius: 32px 32px 0 0;
  white-space: nowrap;
}
.yk-folder__label { gap: 14px; }
.yk-folder--left .yk-folder__tab { left: 5%; }
.yk-folder--right .yk-folder__tab { right: 5%; }

.yk-folder__tab::before,
.yk-folder__tab::after {
  content: "";
  position: absolute;
  bottom: 0;
  width: 32px;
  height: 32px;
  background: var(--c);
  pointer-events: none;
}
.yk-folder__tab::before {
  right: 100%;
  -webkit-mask: radial-gradient(circle 32px at 0 0, transparent 31.5px, #000 32px);
  mask: radial-gradient(circle 32px at 0 0, transparent 31.5px, #000 32px);
}
.yk-folder__tab::after {
  left: 100%;
  -webkit-mask: radial-gradient(circle 32px at 100% 0, transparent 31.5px, #000 32px);
  mask: radial-gradient(circle 32px at 100% 0, transparent 31.5px, #000 32px);
}

.yk-folder__num {
  padding: 2px 8px;
  background: var(--tag);
  font-size: clamp(1.25rem, 2.5vw, 2rem);
  font-weight: 700;
  transition: transform 0.24s ease;
}
.yk-folder:hover .yk-folder__num { transform: rotate(-6deg) scale(1.08); }

.yk-folder__title {
  position: relative;
  font-size: clamp(1.4rem, 3.2vw, 2.65rem);
  font-weight: 700;
  letter-spacing: 0.12em;
}

.yk-folder__pencil {
  position: absolute;
  left: -4px;
  bottom: -12px;
  width: calc(100% + 4px);
  height: 18px;
  overflow: visible;
  pointer-events: none;
}
.yk-folder__pencil path {
  fill: none;
  stroke: #111111;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.01;
  opacity: 0;
  transition: stroke-dashoffset 0.45s ease, opacity 0.1s ease;
}
.yk-folder__pencil path + path { stroke-width: 4; }

.yk-folder:hover .yk-folder__pencil path,
.yk-folder:focus-visible .yk-folder__pencil path {
  stroke-dashoffset: 0;
  opacity: 0.92;
}
.yk-folder:hover .yk-folder__pencil path + path,
.yk-folder:focus-visible .yk-folder__pencil path + path {
  opacity: 0.6;
  transition-delay: 0.25s;
}

.yk-folder__body {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  height: 100%;
  padding: 18px 28px;
  box-sizing: border-box;
}
.yk-folder--right .yk-folder__body { justify-content: flex-end; }

.yk-folder__sticker {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 2px solid #111111;
  background: var(--badge);
  font-size: 1.2rem;
  font-weight: 700;
  box-shadow: 3px 3px 0 #111111;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}
.yk-folder--left .yk-folder__sticker { transform: rotate(-8deg); }
.yk-folder--right .yk-folder__sticker { transform: rotate(8deg); }
.yk-folder:hover .yk-folder__sticker { transform: translateY(-4px) rotate(0deg) scale(1.08); }

.yk-folder__card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 4px 4px 0 #111111;
  transform: rotate(-1.5deg);
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.26s ease;
}
.yk-folder--right .yk-folder__card { transform: rotate(1.5deg); }
.yk-folder:hover .yk-folder__card {
  transform: translateY(-5px) rotate(0deg);
  box-shadow: 6px 6px 0 #111111;
}
.yk-folder__card-top { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; }
.yk-folder__card-meta { font-size: 10px; opacity: 0.75; }

@media (prefers-reduced-motion: reduce) {
  .yk-folder,
  .yk-folder__num,
  .yk-folder__pencil path,
  .yk-folder__sticker,
  .yk-folder__card {
    transition: none;
  }
}

html, body { overflow-x: clip; }
body { margin: 0 !important; display: block !important; }
#root { width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }
.yk-hero { width: 100vw; margin-left: calc(50% - 50vw); }

@media (max-width: 640px) {
  .yk-folders { padding: 50px 0 0; }
  .yk-folder-slot { height: 112px; }

  .yk-folder__tab { min-width: 0; height: 38px; padding: 6px 14px 2px; border-radius: 16px 16px 0 0; }
  .yk-folder__label { gap: 8px; }
  .yk-folder__tab::before, .yk-folder__tab::after { width: 16px; height: 16px; }
  .yk-folder__tab::before { -webkit-mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px); mask: radial-gradient(circle 16px at 0 0, transparent 15.5px, #000 16px); }
  .yk-folder__tab::after { -webkit-mask: radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px); mask: radial-gradient(circle 16px at 100% 0, transparent 15.5px, #000 16px); }

  .yk-folder-slot:nth-child(1) .yk-folder__tab { left: 8%; right: auto; }
  .yk-folder-slot:nth-child(2) .yk-folder__tab { left: 24%; right: auto; }
  .yk-folder-slot:nth-child(3) .yk-folder__tab { left: auto; right: 22%; }
  .yk-folder-slot:nth-child(4) .yk-folder__tab { left: auto; right: 8%; }

  .yk-folder__num { padding: 1px 4px; font-size: 0.85rem; }
  .yk-folder__title { font-size: 1rem; letter-spacing: 0.06em; }
  .yk-folder__pencil { height: 10px; bottom: -6px; }

  .yk-folder__body,
  .yk-folder--right .yk-folder__body { height: auto; padding: 8px 20px; justify-content: space-between; align-items: flex-start; }
  .yk-folder__sticker { width: 40px; height: 40px; font-size: 1rem; }
  .yk-folder__card { padding: 6px 10px; }
}

:has(> .yk-hero) { display: flex !important; flex-direction: column; min-height: 100vh; min-height: 100svh; }
.yk-hero { margin-top: auto; flex-shrink: 0; border-bottom: 0; }
.yk-folders { padding-bottom: 0 !important; }
.yk-folder-slot:last-child { height: 152px; margin-bottom: -16px; }

@media (max-width: 640px) {
  .yk-folder-slot:last-child { height: 128px; }
  .yk-folder-slot:nth-child(even) .yk-folder__body { flex-direction: row-reverse; }
}
`;
