import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PROJECTS } from '../data/projects';
import { ProjectFrameFallback } from '../components/ProjectFrameFallback';
import Seo from '../components/Seo';
import { getProjectSeo } from '../data/seo';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectPage() {
	const { id } = useParams();
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const currentIndex = PROJECTS.findIndex(p => p.id === id);
	const project = currentIndex !== -1 ? PROJECTS[currentIndex] : null;

	const [activeIdx, setActiveIdx] = useState(0);
	const [failedKeys, setFailedKeys] = useState({});
	const [lightboxOpen, setLightboxOpen] = useState(false);

	const frames = project?.images?.length ? project.images : [''];
	const totalFrames = frames.length;

	useEffect(() => {
		setActiveIdx(0);
		setLightboxOpen(false);
		window.scrollTo(0, 0);
	}, [id]);

	useEffect(() => {
		if (!lightboxOpen) return;

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const onKeyDown = e => {
			if (e.key === 'Escape') setLightboxOpen(false);
			if (totalFrames > 1 && e.key === 'ArrowRight') {
				setActiveIdx(prev => (prev + 1) % totalFrames);
			}
			if (totalFrames > 1 && e.key === 'ArrowLeft') {
				setActiveIdx(prev => (prev - 1 + totalFrames) % totalFrames);
			}
		};

		window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [lightboxOpen, totalFrames]);

	if (!project) {
		return (
			<main className='pj-page'>
				<Seo {...getProjectSeo(project, lang)} />
				<style>{css}</style>
				<div className='pj-container pj-not-found'>
					<div className='pj-not-found__card'>
						<span className='pj-not-found__code'>404</span>
						<h1 className='pj-not-found__title'>{t('project.notFoundTitle')}</h1>
						<p className='pj-not-found__text'>{t('project.notFoundText')}</p>
						<Link to='/work' className='pj-btn pj-btn--primary'>
							{t('project.backToWork')}
						</Link>
					</div>
				</div>
			</main>
		);
	}

	const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
	const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
	const projectTitle = t(`projects.${project.id}.title`, { defaultValue: project.title });
	const projectCategory = t(`projects.${project.id}.category`, { defaultValue: project.category });
	const projectRole = t(`projects.${project.id}.role`, { defaultValue: project.role });
	const projectStatus = t(`projects.${project.id}.status`, { defaultValue: project.status });
	const projectSummary = t(`projects.${project.id}.summary`, { defaultValue: project.summary });
	const projectOverview = t(`projects.${project.id}.overview`, {
		defaultValue: project.overview || project.summary,
	});
	const projectHighlights = t(`projects.${project.id}.highlights`, {
		returnObjects: true,
		defaultValue: project.highlights || [],
	});
	const projectCaptions = t(`projects.${project.id}.captions`, {
		returnObjects: true,
		defaultValue: project.captions || [],
	});

	const hasUrl = Boolean(project.url && project.url.trim());
	const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim());
	const hasHighlights = Boolean(projectHighlights.length);
	const activeCaption = projectCaptions[activeIdx] || '';

	const markFailed = key => {
		setFailedKeys(prev => (prev[key] ? prev : { ...prev, [key]: true }));
	};

	const renderSlide = (idx, inLightbox = false) => {
		const src = frames[idx];
		const key = `${project.id}-${idx}`;
		const showFallback = !src || failedKeys[key];

		if (showFallback) {
			return (
				<ProjectFrameFallback
					title={projectTitle}
					accent={project.accent}
					frameIndex={idx}
					totalFrames={totalFrames}
				/>
			);
		}

		return (
			<img
				src={src}
				alt={`${projectTitle} — ${activeCaption || idx + 1}`}
				className={inLightbox ? 'pj-lightbox__img' : 'pj-stage__img'}
				onError={() => markFailed(key)}
			/>
		);
	};

	const metaItems = [
		projectRole && { label: t('project.role'), value: projectRole },
		project.year && { label: t('project.year'), value: project.year },
		projectStatus && { label: t('project.status'), value: projectStatus },
		{ label: t('project.category'), value: projectCategory },
		{
			label: t('project.frames'),
			value: t('project.views', { count: String(totalFrames).padStart(2, '0') }),
		},
	].filter(Boolean);

	return (
		<main className='pj-page' style={{ '--pj-accent': project.accent }}>
			<Seo {...getProjectSeo(project, lang)} />
			<style>{css}</style>

			<svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
				<filter id='pj-rough' x='-5%' y='-20%' width='110%' height='140%'>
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

			<div className='pj-container'>
				{/* Yuqori breadcrumb qatori */}
				<div className='pj-topbar'>
					<Link to='/work' className='pj-back'>
						{t('project.backToWork')}
					</Link>
					<span className='pj-index-pill'>
						{project.num} / {String(PROJECTS.length).padStart(2, '0')}
					</span>
				</div>

				{/* Hero karta */}
				<motion.header
					className='pj-hero'
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.38, ease: EASE }}
				>
					<span className='pj-hero__tab' aria-hidden='true'>
						{project.num} // {projectCategory}
					</span>

					<div className='pj-hero__top'>
						<div className='pj-hero__heading-col'>
							<div className='pj-heading-wrap'>
								<h1 className='pj-title'>{projectTitle}</h1>
								<svg
									viewBox='0 0 420 22'
									preserveAspectRatio='none'
									className='pj-underline'
									aria-hidden='true'
								>
									<g filter='url(#pj-rough)'>
										<path
											d='M3 11 C110 14, 240 8, 417 11'
											fill='none'
											stroke='#111111'
											strokeWidth='6'
											strokeLinecap='round'
										/>
										<path
											d='M8 15 C140 12, 280 16, 410 14'
											fill='none'
											stroke='#111111'
											strokeWidth='2.4'
											strokeLinecap='round'
											opacity='0.5'
										/>
									</g>
								</svg>
							</div>

							<p className='pj-summary'>{projectSummary}</p>
						</div>

						<div className='pj-actions'>
							{hasUrl ? (
								<a
									href={project.url}
									target='_blank'
									rel='noopener noreferrer'
									className='pj-btn pj-btn--primary'
								>
									{t('project.liveSite')}
								</a>
							) : (
								<span className='pj-btn pj-btn--muted'>{t('project.liveLinkSoon')}</span>
							)}

							{hasRepo && (
								<a
									href={project.repoUrl}
									target='_blank'
									rel='noopener noreferrer'
									className='pj-btn'
								>
									{t('project.sourceCode')}
								</a>
							)}
						</div>
					</div>

					{/* Meta qatori */}
					<div className='pj-meta'>
						{metaItems.map(item => (
							<div key={item.label} className='pj-meta__cell'>
								<span className='pj-meta__label'>{item.label}</span>
								<span className='pj-meta__value'>{item.value}</span>
							</div>
						))}
					</div>
				</motion.header>

				{/* Asosiy galereya */}
				<motion.section
					className='pj-gallery'
					aria-label={t('project.gallery')}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.42, delay: 0.06, ease: EASE }}
				>
					<div
						className='pj-stage'
						role='button'
						tabIndex={0}
						onClick={() => setLightboxOpen(true)}
						onKeyDown={e => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								setLightboxOpen(true);
							}
						}}
						aria-label={t('project.imageZoom')}
					>
						{renderSlide(activeIdx)}

						<span className='pj-frame-badge'>
							{String(activeIdx + 1).padStart(2, '0')}/{String(totalFrames).padStart(2, '0')}
						</span>

						<span className='pj-zoom-pill'>{t('project.expand')}</span>

						{totalFrames > 1 && (
							<>
								<button
									type='button'
									className='pj-nav-arrow pj-nav-arrow--prev'
									onClick={e => {
										e.stopPropagation();
										setActiveIdx(prev => (prev - 1 + totalFrames) % totalFrames);
									}}
									aria-label={t('project.previousImage')}
								>
									←
								</button>
								<button
									type='button'
									className='pj-nav-arrow pj-nav-arrow--next'
									onClick={e => {
										e.stopPropagation();
										setActiveIdx(prev => (prev + 1) % totalFrames);
									}}
									aria-label={t('project.nextImage')}
								>
									→
								</button>
							</>
						)}
					</div>

					{activeCaption && (
						<p className='pj-caption'>
							<strong>{String(activeIdx + 1).padStart(2, '0')}.</strong> {activeCaption}
						</p>
					)}

					{totalFrames > 1 && (
						<div className='pj-thumbs'>
							{frames.map((_, idx) => (
								<button
									key={`${project.id}-thumb-${idx}`}
									type='button'
									onClick={() => setActiveIdx(idx)}
									className={`pj-thumb ${idx === activeIdx ? 'pj-thumb--active' : ''}`}
									aria-label={t('project.viewFrame', { count: idx + 1 })}
									aria-current={idx === activeIdx}
								>
									{renderSlide(idx)}
									<span className='pj-thumb__num'>{String(idx + 1).padStart(2, '0')}</span>
								</button>
							))}
						</div>
					)}
				</motion.section>

				{/* Tavsif va asosiy xususiyatlar */}
				<motion.section
					className={`pj-details ${hasHighlights ? '' : 'pj-details--single'}`}
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.42, delay: 0.12, ease: EASE }}
				>
					<div className='pj-panel'>
						<span className='pj-panel__label'>{t('project.overview')}</span>
						<p className='pj-overview'>{projectOverview}</p>

						{project.stack?.length > 0 && (
							<div className='pj-stack-block'>
								<span className='pj-panel__sublabel'>{t('project.techStack')}</span>
								<div className='pj-stack'>
									{project.stack.map(tech => (
										<span key={tech} className='pj-stack__item'>
											{tech}
										</span>
									))}
								</div>
							</div>
						)}
					</div>

					{hasHighlights && (
						<div className='pj-panel pj-panel--accent'>
							<span className='pj-panel__label'>{t('project.highlights')}</span>
							<ul className='pj-list'>
								{projectHighlights.map((item, idx) => (
									<li key={idx} className='pj-list__item'>
										<span className='pj-list__idx'>{String(idx + 1).padStart(2, '0')}</span>
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>
					)}
				</motion.section>

				{/* Oldingi / Keyingi loyiha */}
				<nav className='pj-pager' aria-label={t('project.otherProjects')}>
					<Link
						to={`/work/${prevProject.id}`}
						className='pj-pager__card'
						style={{ '--pg-c': prevProject.accent }}
					>
						<span className='pj-pager__tab'>{prevProject.num}</span>
						<span className='pj-pager__dir'>{t('project.previousProject')}</span>
						<span className='pj-pager__title'>
							{t(`projects.${prevProject.id}.title`, { defaultValue: prevProject.title })}
						</span>
					</Link>

					<Link
						to={`/work/${nextProject.id}`}
						className='pj-pager__card pj-pager__card--next'
						style={{ '--pg-c': nextProject.accent }}
					>
						<span className='pj-pager__tab'>{nextProject.num}</span>
						<span className='pj-pager__dir'>{t('project.nextProject')}</span>
						<span className='pj-pager__title'>
							{t(`projects.${nextProject.id}.title`, { defaultValue: nextProject.title })}
						</span>
					</Link>
				</nav>
			</div>

			{/* Fullscreen Lightbox */}
			{lightboxOpen && (
				<div
					className='pj-lightbox'
					role='dialog'
					aria-modal='true'
					aria-label={`${projectTitle} — ${t('project.gallery')}`}
					onClick={() => setLightboxOpen(false)}
				>
					<div className='pj-lightbox__inner' onClick={e => e.stopPropagation()}>
						<div className='pj-lightbox__bar'>
							<span>
								{projectTitle} — {String(activeIdx + 1).padStart(2, '0')}/
								{String(totalFrames).padStart(2, '0')}
							</span>
							<button
								type='button'
								className='pj-lightbox__close'
								onClick={() => setLightboxOpen(false)}
								aria-label={t('project.close')}
							>
								ESC ×
							</button>
						</div>

						<div className='pj-lightbox__stage'>
							{renderSlide(activeIdx, true)}
							{totalFrames > 1 && (
								<>
									<button
										type='button'
										className='pj-nav-arrow pj-nav-arrow--prev'
										onClick={() => setActiveIdx(prev => (prev - 1 + totalFrames) % totalFrames)}
									aria-label={t('project.previousImage')}
									>
										←
									</button>
									<button
										type='button'
										className='pj-nav-arrow pj-nav-arrow--next'
										onClick={() => setActiveIdx(prev => (prev + 1) % totalFrames)}
									aria-label={t('project.nextImage')}
									>
										→
									</button>
								</>
							)}
						</div>

						{activeCaption && <p className='pj-lightbox__caption'>{activeCaption}</p>}
					</div>
				</div>
			)}
		</main>
	);
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap");

.pj-page {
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
  padding: 36px 24px 96px;
  box-sizing: border-box;
}

.pj-container {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}

/* ---------- TOPBAR ---------- */
.pj-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 40px;
}

.pj-back {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 3px 3px 0 #111111;
  color: #111111;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
}
.pj-back:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 #111111;
}

.pj-index-pill {
  padding: 5px 12px;
  background: var(--pj-accent);
  border: 1.5px solid #111111;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

/* ---------- HERO ---------- */
.pj-hero {
  position: relative;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 6px 6px 0 #111111;
  padding: 32px 32px 24px;
  margin-bottom: 36px;
}

.pj-hero__tab {
  position: absolute;
  top: -24px;
  left: 20px;
  height: 24px;
  padding: 0 14px;
  display: inline-flex;
  align-items: center;
  background: var(--pj-accent);
  border: 1.5px solid #111111;
  border-bottom: 0;
  border-radius: 10px 10px 0 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.pj-hero__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
}

.pj-hero__heading-col {
  flex: 1 1 420px;
}

.pj-heading-wrap {
  display: inline-block;
  margin-bottom: 18px;
}

.pj-title {
  margin: 0;
  font-size: clamp(2rem, 4.6vw, 3.25rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: 0.02em;
}

.pj-underline {
  display: block;
  width: calc(100% + 8px);
  height: 16px;
  margin: 2px 0 0 -3px;
  overflow: visible;
}

.pj-summary {
  margin: 0;
  max-width: 660px;
  font-size: 14px;
  line-height: 1.7;
  color: #222222;
}

.pj-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 6px;
}

.pj-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  background: #FFFEFA;
  border: 1.5px solid #111111;
  box-shadow: 3px 3px 0 #111111;
  color: #111111;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
}
.pj-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 #111111;
}
.pj-btn--primary {
  background: var(--pj-accent);
}
.pj-btn--muted {
  box-shadow: none;
  border-style: dashed;
  opacity: 0.58;
  cursor: default;
}
.pj-btn--muted:hover {
  transform: none;
  box-shadow: none;
}

.pj-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px dashed rgba(17, 17, 17, 0.28);
}

.pj-meta__cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pj-meta__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  opacity: 0.55;
}

.pj-meta__value {
  font-size: 12.5px;
  font-weight: 700;
}

/* ---------- GALEREYA ---------- */
.pj-gallery {
  margin-bottom: 36px;
}

.pj-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9.5;
  background: #EAE9E4;
  border: 1.5px solid #111111;
  box-shadow: 6px 6px 0 #111111;
  overflow: hidden;
  cursor: zoom-in;
}

.pj-stage__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.pj-frame-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 4;
  padding: 4px 8px;
  background: rgba(17, 17, 17, 0.85);
  color: #FFFEFA;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  border-radius: 3px;
}

.pj-zoom-pill {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 4;
  padding: 4px 10px;
  background: #FFFEFA;
  border: 1.5px solid #111111;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  opacity: 0.92;
}

.pj-nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  background: #FFFEFA;
  border: 1.5px solid #111111;
  box-shadow: 3px 3px 0 #111111;
  color: #111111;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}
.pj-nav-arrow:hover {
  background: var(--pj-accent);
  transform: translateY(-50%) scale(1.06);
}
.pj-nav-arrow--prev { left: 14px; }
.pj-nav-arrow--next { right: 14px; }

.pj-caption {
  margin: 12px 0 0;
  font-size: 12px;
  opacity: 0.78;
}

.pj-thumbs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 16px;
}

.pj-thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 1.5px solid #111111;
  background: #EAE9E4;
  overflow: hidden;
  cursor: pointer;
  opacity: 0.68;
  transition: opacity 180ms ease, transform 180ms ease, box-shadow 180ms ease;
}
.pj-thumb:hover {
  opacity: 0.95;
  transform: translateY(-2px);
}
.pj-thumb--active {
  opacity: 1;
  box-shadow: 4px 4px 0 #111111;
  transform: translate(-2px, -2px);
}
.pj-thumb--active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: var(--pj-accent);
  z-index: 4;
}
.pj-thumb__num {
  position: absolute;
  left: 6px;
  top: 6px;
  z-index: 5;
  padding: 1px 5px;
  background: rgba(17, 17, 17, 0.8);
  color: #FFFEFA;
  font-size: 9px;
  font-weight: 700;
}

/* Thumbnail ichidagi fallback ixcham ko'rinishi */
.pj-thumb .pf-fallback {
  padding: 6px;
}
.pj-thumb .pf-fallback__chrome {
  padding-bottom: 4px;
}
.pj-thumb .pf-fallback__label,
.pj-thumb .pf-fallback__title {
  display: none;
}

/* ---------- DETAILS ---------- */
.pj-details {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 28px;
  margin-bottom: 52px;
}

.pj-details--single {
  grid-template-columns: 1fr;
}

.pj-panel {
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 5px 5px 0 #111111;
  padding: 26px 28px;
}

.pj-panel--accent {
  background: color-mix(in srgb, var(--pj-accent) 22%, #FFFEFA);
}

.pj-panel__label {
  display: inline-block;
  margin-bottom: 14px;
  padding: 2px 8px;
  background: var(--pj-accent);
  border: 1px solid #111111;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.pj-panel__sublabel {
  display: block;
  margin-bottom: 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  opacity: 0.6;
}

.pj-overview {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: #1F1F1F;
}

.pj-stack-block {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px dashed rgba(17, 17, 17, 0.25);
}

.pj-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.pj-stack__item {
  padding: 3px 9px;
  background: #FFFEFA;
  border: 1px dashed rgba(17, 17, 17, 0.55);
  font-size: 11px;
  font-weight: 700;
}

.pj-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pj-list__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 13px;
  line-height: 1.65;
}

.pj-list__idx {
  flex-shrink: 0;
  padding: 1px 6px;
  background: #111111;
  color: #FFFEFA;
  font-size: 10px;
  font-weight: 700;
  margin-top: 3px;
}

/* ---------- PAGER ---------- */
.pj-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding-top: 18px;
}

.pj-pager__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px 22px;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 4px 4px 0 #111111;
  color: #111111;
  text-decoration: none;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease;
}
.pj-pager__card:hover {
  transform: translate(-2px, -3px);
  box-shadow: 7px 7px 0 #111111;
}
.pj-pager__card--next {
  align-items: flex-end;
  text-align: right;
}

.pj-pager__tab {
  position: absolute;
  top: -20px;
  left: 16px;
  height: 20px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  background: var(--pg-c);
  border: 1.5px solid #111111;
  border-bottom: 0;
  border-radius: 7px 7px 0 0;
  font-size: 10px;
  font-weight: 700;
}
.pj-pager__card--next .pj-pager__tab {
  left: auto;
  right: 16px;
}

.pj-pager__dir {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.6;
}
.pj-pager__title {
  font-size: clamp(1rem, 2vw, 1.35rem);
  font-weight: 700;
}

/* ---------- LIGHTBOX ---------- */
.pj-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(17, 17, 17, 0.86);
}
.pj-lightbox__inner {
  width: min(1100px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pj-lightbox__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #FFFEFA;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.pj-lightbox__close {
  padding: 5px 12px;
  background: #FFFEFA;
  border: 1.5px solid #111111;
  color: #111111;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.pj-lightbox__stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9.5;
  max-height: 76vh;
  background: #1A1A1A;
  border: 2px solid #FFFEFA;
  overflow: hidden;
}
.pj-lightbox__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.pj-lightbox__caption {
  margin: 0;
  color: rgba(255, 254, 250, 0.85);
  font-size: 12px;
}

/* ---------- NOT FOUND ---------- */
.pj-not-found {
  padding-top: 64px;
  display: grid;
  place-items: center;
}
.pj-not-found__card {
  max-width: 460px;
  padding: 36px 32px;
  background: #FFFFFF;
  border: 1.5px solid #111111;
  box-shadow: 6px 6px 0 #111111;
  text-align: center;
}
.pj-not-found__code {
  display: inline-block;
  margin-bottom: 12px;
  padding: 3px 10px;
  background: #FF7A4D;
  border: 1.5px solid #111111;
  font-size: 12px;
  font-weight: 700;
}
.pj-not-found__title {
  margin: 0 0 10px;
  font-size: 1.5rem;
}
.pj-not-found__text {
  margin: 0 0 22px;
  font-size: 13px;
  line-height: 1.65;
  opacity: 0.78;
}

/* ---------- RESPONSIVE ---------- */
@media (max-width: 860px) {
  .pj-page {
    padding: 28px 18px 72px;
    background-size: 112px 112px;
  }
  .pj-hero {
    padding: 24px 20px 20px;
  }
  .pj-details {
    grid-template-columns: 1fr;
  }
  .pj-thumbs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .pj-pager {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .pj-pager__card--next {
    align-items: flex-start;
    text-align: left;
  }
  .pj-pager__card--next .pj-pager__tab {
    left: 16px;
    right: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pj-back,
  .pj-btn,
  .pj-nav-arrow,
  .pj-thumb,
  .pj-pager__card {
    transition: none;
  }
}
`;
