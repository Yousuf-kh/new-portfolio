import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PROJECTS } from '../data/projects';
import { ScrambleHeading } from '../components/ScrambleHeading';
import Seo from '../components/Seo';
import { getPageSeo } from '../data/seo';
import { ProjectFrameFallback } from '../components/ProjectFrameFallback';

const EASE = [0.22, 1, 0.36, 1];
const SLIDE_INTERVAL_MS = 480;

function usePrefersReducedMotion() {
	const [reduced, setReduced] = useState(false);

	useEffect(() => {
		if (typeof window === 'undefined' || !window.matchMedia) return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => setReduced(mq.matches);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	}, []);

	return reduced;
}

export default function WorkPage() {
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const reducedMotion = usePrefersReducedMotion();
	const [underlineDrawn, setUnderlineDrawn] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setUnderlineDrawn(true), 500);
		return () => clearTimeout(timer);
	}, []);

	return (
		<main className='wk-page'>
			<Seo {...getPageSeo('work', lang)} />
			<style>{css}</style>

			<svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
				<filter id='wk-rough' x='-5%' y='-20%' width='110%' height='140%'>
					<feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='2' result='noise' />
					<feDisplacementMap
						in='SourceGraphic'
						in2='noise'
						scale='2'
						xChannelSelector='R'
						yChannelSelector='G'
					/>
				</filter>
			</svg>

			<div className='wk-container'>
				<motion.header
					className='wk-header'
					initial={reducedMotion ? false : { opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.38, ease: EASE }}
				>
					<div className='wk-heading-wrap'>
						<ScrambleHeading text={t('work.heading')} className='wk-heading' />
						<svg
							viewBox='0 0 420 22'
							preserveAspectRatio='none'
							className={`wk-underline${underlineDrawn ? ' wk-underline--drawn' : ''}`}
							aria-hidden='true'
						>
							<g filter='url(#wk-rough)'>
								<path
									d='M3 11 C110 14, 240 8, 417 11'
									fill='none'
									pathLength='1'
									stroke='#111111'
									strokeWidth='6'
									strokeLinecap='round'
								/>
								<path
									d='M8 15 C140 12, 280 16, 410 14'
									fill='none'
									pathLength='1'
									stroke='#111111'
									strokeWidth='2.4'
									strokeLinecap='round'
									opacity='0.52'
								/>
							</g>
						</svg>
					</div>

					<div className='wk-header-meta'>
						<span className='wk-count-pill'>
							{t('work.projectCount', { count: String(PROJECTS.length).padStart(2, '0') })}
						</span>
						<p className='wk-hint'>{t('work.hint')}</p>
					</div>
				</motion.header>

				<section className='wk-grid' aria-label={t('work.ariaLabel')}>
					{PROJECTS.map((project, index) => (
						<ProjectCard
							key={project.id}
							project={project}
							index={index}
							featured={index === 0}
							reducedMotion={reducedMotion}
						/>
					))}
				</section>
			</div>
		</main>
	);
}

function ProjectCard({ project, index, featured, reducedMotion }) {
	const { t } = useTranslation();
	const title = t(`projects.${project.id}.title`, { defaultValue: project.title });
	const category = t(`projects.${project.id}.category`, { defaultValue: project.category });
	const summary = t(`projects.${project.id}.summary`, { defaultValue: project.summary });
	const frames = project.images?.length ? project.images : [''];
	const totalFrames = frames.length;
	const hasUrl = Boolean(project.url && project.url.trim());

	const [hovered, setHovered] = useState(false);
	const [frameIdx, setFrameIdx] = useState(0);
	const [failedKeys, setFailedKeys] = useState({});

	useEffect(() => {
		if (!hovered || totalFrames <= 1 || reducedMotion) return;

		const timer = setInterval(() => {
			setFrameIdx(prev => (prev + 1) % totalFrames);
		}, SLIDE_INTERVAL_MS);

		return () => clearInterval(timer);
	}, [hovered, totalFrames, reducedMotion]);

	const handleEnter = () => setHovered(true);
	const handleLeave = () => {
		setHovered(false);
		setFrameIdx(0);
	};

	const markFailed = key => {
		setFailedKeys(prev => (prev[key] ? prev : { ...prev, [key]: true }));
	};

	return (
		<motion.article
			className={`wk-card-slot ${featured ? 'wk-card-slot--featured' : ''}`}
			initial={reducedMotion ? false : { opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, delay: index * 0.06, ease: EASE }}
		>
			<Link
				to={`/work/${project.id}`}
				className={`wk-card ${featured ? 'wk-card--featured' : ''}`}
				onMouseEnter={handleEnter}
				onMouseLeave={handleLeave}
				onFocus={handleEnter}
				onBlur={handleLeave}
			>
				<span
					className='wk-card__tab'
					style={{ backgroundColor: project.accent }}
					aria-hidden='true'
				>
					{project.num}
				</span>

				<div className='wk-media' style={{ '--p-accent': project.accent }}>
					{frames.map((src, i) => {
						const slideKey = `${project.id}-${i}`;
						const isActive = i === frameIdx;
						const showFallback = !src || failedKeys[slideKey];

						return (
							<div
								key={slideKey}
								className={`wk-slide ${isActive ? 'wk-slide--active' : ''}`}
								aria-hidden={!isActive}
							>
								{showFallback ? (
									<ProjectFrameFallback
										title={title}
										accent={project.accent}
										frameIndex={i}
										totalFrames={totalFrames}
									/>
								) : (
									<img
										src={src}
										alt={`${title} — ${i + 1}`}
										className='wk-slide__img'
										loading={index < 2 && i === 0 ? 'eager' : 'lazy'}
										decoding='async'
										onError={() => markFailed(slideKey)}
									/>
								)}
							</div>
						);
					})}

					<span className='wk-frame-badge'>
						{String(frameIdx + 1).padStart(2, '0')}/{String(totalFrames).padStart(2, '0')}
					</span>

					{totalFrames > 1 && (
						<div className='wk-progress' aria-hidden='true'>
							{frames.map((_, i) => (
								<span
									key={i}
									className={`wk-progress__seg ${i === frameIdx ? 'wk-progress__seg--active' : ''}`}
								/>
							))}
						</div>
					)}
				</div>

				<div className='wk-info'>
					<div className='wk-info__top'>
						<span className='wk-cat' style={{ backgroundColor: project.accent }}>
							{category}
						</span>
						{project.year && <span className='wk-year'>{project.year}</span>}
					</div>

					<h2 className='wk-title'>{title}</h2>

					{summary && <p className='wk-summary'>{summary}</p>}

					{project.stack?.length > 0 && (
						<div className='wk-stack'>
							{project.stack.map(tech => (
								<span key={tech} className='wk-stack__item'>
									{tech}
								</span>
							))}
						</div>
					)}

					<div className='wk-footer'>
						<span className='wk-cta'>
							<span>{t('work.viewCase')}</span>
							<ArrowRight />
						</span>
						{hasUrl && <span className='wk-live-dot'>{t('work.live')}</span>}
					</div>
				</div>
			</Link>
		</motion.article>
	);
}

function ArrowRight() {
	return (
		<svg viewBox='0 0 14 14' className='wk-cta__arrow' aria-hidden='true'>
			<path
				d='M2 7 H12 M8 3 L12 7 L8 11'
				fill='none'
				stroke='currentColor'
				strokeWidth='1.8'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap");

.wk-page {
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
  padding: 56px 24px 96px;
  box-sizing: border-box;
}

.wk-container {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}

.wk-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 52px;
}

.wk-heading-wrap { display: inline-block; }

.wk-heading {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  color: #111111;
}

.wk-underline {
  display: block;
  width: calc(100% + 10px);
  height: 18px;
  margin: 2px 0 0 -4px;
  overflow: visible;
}

.wk-underline path {
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.01;
  opacity: 0;
  transition: stroke-dashoffset 0.45s ease, opacity 0.1s ease;
}

.wk-underline--drawn path {
  stroke-dashoffset: 0;
  opacity: 0.92;
}

.wk-underline--drawn path + path {
  opacity: 0.55;
  transition-delay: 0.25s;
}

.wk-header-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.wk-count-pill {
  display: inline-block;
  padding: 4px 12px;
  background: #FF7A4D;
  border: 1.5px solid #111111;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.wk-hint {
  margin: 0;
  font-size: 12px;
  opacity: 0.68;
}

.wk-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 44px 30px;
}

.wk-card-slot { min-width: 0; }
.wk-card-slot--featured { grid-column: 1 / -1; }

.wk-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 5px 5px 0 #111111;
  color: #111111;
  text-decoration: none;
  box-sizing: border-box;
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.wk-card:hover,
.wk-card:focus-visible {
  transform: translate(-3px, -4px);
  box-shadow: 8px 9px 0 #111111;
  outline: none;
}

.wk-card--featured {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(280px, 1fr);
}

.wk-card__tab {
  position: absolute;
  top: -22px;
  left: 18px;
  z-index: 6;
  height: 22px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  border: 1.5px solid #111111;
  border-bottom: 0;
  border-radius: 8px 8px 0 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.wk-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #EAE9E4;
}

.wk-card--featured .wk-media {
  height: 100%;
  min-height: 290px;
}

.wk-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  z-index: 1;
}
.wk-slide--active {
  opacity: 1;
  z-index: 2;
}
.wk-slide__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.wk-frame-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 4;
  padding: 3px 7px;
  background: rgba(17, 17, 17, 0.82);
  color: #FFFEFA;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  border-radius: 3px;
}

.wk-progress {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  z-index: 4;
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 160ms ease;
}
.wk-card:hover .wk-progress,
.wk-card:focus-visible .wk-progress { opacity: 1; }

.wk-progress__seg {
  flex: 1;
  height: 3px;
  background: rgba(255, 254, 250, 0.45);
  border: 1px solid rgba(17, 17, 17, 0.35);
}
.wk-progress__seg--active {
  background: #111111;
  border-color: #111111;
}

.wk-info {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 20px 22px 18px;
  border-top: 1.5px solid #111111;
  box-sizing: border-box;
}
.wk-card--featured .wk-info {
  border-top: 0;
  border-left: 1.5px solid #111111;
  padding: 28px 28px 24px;
}

.wk-info__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.wk-cat {
  display: inline-block;
  padding: 2px 8px;
  border: 1px solid #111111;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
}

.wk-year {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.58;
}

.wk-title {
  margin: 0 0 10px;
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
}
.wk-card--featured .wk-title {
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
}

.wk-summary {
  margin: 0 0 16px;
  font-size: 12.5px;
  line-height: 1.65;
  color: #242424;
}

.wk-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}
.wk-stack__item {
  padding: 2px 7px;
  border: 1px dashed rgba(17, 17, 17, 0.45);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.03em;
  background: #FFFEFA;
}

.wk-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px dashed rgba(17, 17, 17, 0.22);
}

.wk-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.wk-cta__arrow {
  width: 13px;
  height: 13px;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.wk-card:hover .wk-cta__arrow,
.wk-card:focus-visible .wk-cta__arrow {
  transform: translateX(4px);
}

.wk-live-dot {
  padding: 2px 6px;
  border: 1px solid #111111;
  background: #9EF08A;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

@media (max-width: 860px) {
  .wk-page {
    padding: 40px 18px 72px;
    background-size: 112px 112px;
  }
  .wk-header { margin-bottom: 42px; }
  .wk-header-meta { align-items: flex-start; }
  .wk-grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }
  .wk-card--featured { grid-template-columns: 1fr; }
  .wk-card--featured .wk-media { min-height: 0; }
  .wk-card--featured .wk-info {
    border-left: 0;
    border-top: 1.5px solid #111111;
    padding: 20px 22px 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wk-card,
  .wk-progress,
  .wk-cta__arrow { transition: none; }
}
`;
