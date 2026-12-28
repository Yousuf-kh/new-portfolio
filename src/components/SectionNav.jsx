import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SECTIONS } from '../data/sections';
import LanguageSwitcher from './LanguageSwitcher';

const FLIGHT_TRANSITION = {
	layout: {
		duration: 0.38,
		ease: [0.22, 1, 0.36, 1],
	},
};

const isSectionActive = (sectionPath, currentPath) =>
	currentPath === sectionPath || currentPath.startsWith(`${sectionPath}/`);

export default function SectionNav({ name = 'YUSUF KHAMDAMOV' }) {
	const { pathname } = useLocation();
	const { t } = useTranslation();
	const active = SECTIONS.find(s => isSectionActive(s.path, pathname)) || SECTIONS[0];

	// layoutId faqat Hero'dan kirish uchishida yashaydi, keyin oddiy CSS <span> ga almashadi
	const [flightActive, setFlightActive] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => setFlightActive(false), 420);
		return () => clearTimeout(timer);
	}, []);

	const disableFlight = () => {
		if (flightActive) setFlightActive(false);
	};

	return (
		<nav className={`sn-nav ${flightActive ? 'sn-nav--flying' : ''}`}>
			<style>{css}</style>

			<div className='sn-inner'>
				<div className='sn-topline'>
					<Link to='/' className='sn-pill' style={{ backgroundColor: active.color }}>
						{name}
					</Link>
					<LanguageSwitcher className='ml-auto md:mb-[10px]' />
				</div>

				<div className='sn-track'>
					{SECTIONS.map((s, i) => {
						const isActive = isSectionActive(s.path, pathname);
						const labelContent = (
							<>
								<span className='sn-tab__num' aria-hidden={isActive}>
									<span className='sn-tab__num-inner'>{s.num}</span>
								</span>
								<span className='sn-tab__title'>{t(`sections.${s.id}.title`)}</span>
							</>
						);

						return (
							<Link
								key={s.id}
								to={s.path}
								onClick={disableFlight}
								style={{
									'--tab-c': s.color,
									zIndex: isActive ? 50 : 30 - i,
								}}
								className={`sn-tab ${isActive ? 'sn-tab--active' : 'sn-tab--inactive'}`}
							>
								{/* Uchish tugagach motion.span unmount bo'ladi — border-radius keshda qolib ketmaydi */}
								{flightActive ? (
									<motion.span
										key='flight-bg'
										layoutId={`tab-bg-${s.id}`}
										transition={FLIGHT_TRANSITION}
										style={{
											backgroundColor: isActive ? '#FFFEFA' : s.color,
											borderTopLeftRadius: isActive ? 24 : 18,
											borderTopRightRadius: isActive ? 24 : 0,
										}}
										className='sn-tab__bg sn-tab__bg--flight'
									/>
								) : (
									<span key='static-bg' className='sn-tab__bg' />
								)}

								{/* Aktiv chap botiq quloq */}
								<svg viewBox='0 0 16 16' className='sn-ear sn-ear--left' aria-hidden='true'>
									<path d='M 16 0 A 16 16 0 0 1 0 16 L 16 16 Z' />
								</svg>

								{/* Aktiv o'ng botiq quloq */}
								<svg viewBox='0 0 16 16' className='sn-ear sn-ear--right' aria-hidden='true'>
									<path d='M 0 0 A 16 16 0 0 0 16 16 L 0 16 Z' />
								</svg>

								{/* Aktiv bo'lmagan o'ng qiya yelka */}
								<svg
									viewBox='0 0 24 40'
									preserveAspectRatio='none'
									className='sn-shoulder'
									aria-hidden='true'
								>
									<path d='M 0 0 L 2 0 C 12 0 18 10 24 40 L 0 40 Z' />
								</svg>

								{flightActive ? (
									<motion.span
										key='flight-label'
										layoutId={`tab-label-${s.id}`}
										layout='position'
										transition={FLIGHT_TRANSITION}
										className='sn-tab__label'
									>
										{labelContent}
									</motion.span>
								) : (
									<span key='static-label' className='sn-tab__label'>
										{labelContent}
									</span>
								)}
							</Link>
						);
					})}
				</div>
			</div>
		</nav>
	);
}

const css = `
.sn-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  background: #F4F4F4;
  padding-top: 16px;
}

.sn-inner {
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: flex-end;
  gap: 24px;
}

.sn-topline {
  display: contents;
}

@media (min-width: 768px) {
  .sn-inner {
    padding-left: 12%;
  }
}

.sn-pill {
  flex-shrink: 0;
  white-space: nowrap;
  border-radius: 9999px;
  padding: 6px 16px;
  margin-bottom: 10px;
  font-family: "Space Mono", ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: #111111;
  transition: background-color 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms ease;
}
.sn-pill:hover {
  transform: translateY(-2px);
}

.sn-track {
  display: flex;
  align-items: flex-end;
  max-width: 100%;
  overflow: visible;
}

.sn-tab {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  white-space: nowrap;
  text-decoration: none;
  user-select: none;
  box-sizing: border-box;
  transition:
    height 340ms cubic-bezier(0.22, 1, 0.36, 1),
    padding 340ms cubic-bezier(0.22, 1, 0.36, 1),
    margin 340ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sn-nav--flying .sn-tab {
  transition: none;
}

.sn-tab--active {
  height: 54px;
  padding: 0 36px;
  margin: 0 10px;
}
.sn-tab--active:first-child { margin-left: 0; }
.sn-tab--active:last-child { margin-right: 0; }

.sn-tab--inactive {
  height: 40px;
  padding: 0 18px 0 32px;
  margin: 0;
}
.sn-tab--inactive:first-child {
  padding-left: 22px;
}

/* Tab foni — barcha radius va ranglar toza CSS klass orqali boshqariladi */
.sn-tab__bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: -1px;
  pointer-events: none;
  background-color: var(--tab-c);
  border-radius: 18px 0 0 0;
  transition:
    background-color 340ms cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sn-tab--active .sn-tab__bg {
  background-color: #FFFEFA;
  border-radius: 24px 24px 0 0;
}

.sn-tab__bg--flight {
  transition: none;
}

/* Aktiv tabning yon botiq quloqlari */
.sn-ear {
  position: absolute;
  bottom: -1px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  opacity: 0;
  transform: scaleX(0);
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sn-ear path {
  fill: var(--tab-c);
  transition: fill 340ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sn-ear--left {
  right: calc(100% - 1px);
  transform-origin: right bottom;
}
.sn-ear--right {
  left: calc(100% - 1px);
  transform-origin: left bottom;
}

.sn-tab--active .sn-ear {
  opacity: 1;
  transform: scaleX(1);
}
.sn-tab--active .sn-ear path {
  fill: #FFFEFA;
}

/* Aktiv bo'lmagan tabning o'ng qiya yelkasi */
.sn-shoulder {
  position: absolute;
  top: 0;
  left: calc(100% - 2px);
  width: 24px;
  height: calc(100% + 1px);
  pointer-events: none;
  transform-origin: left bottom;
  opacity: 1;
  transform: scaleX(1);
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sn-shoulder path {
  fill: var(--tab-c);
  transition: fill 340ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sn-tab--active .sn-shoulder {
  opacity: 0;
  transform: scaleX(0);
}

/* Uchish paytida quloqlar ko'rinmay turadi */
.sn-nav--flying .sn-ear,
.sn-nav--flying .sn-shoulder {
  opacity: 0;
  transition: none;
}

/* Matn */
.sn-tab__label {
  position: relative;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  font-family: "Space Mono", ui-monospace, SFMono-Regular, monospace;
  line-height: 1;
  color: #111111;
  text-transform: uppercase;
}

.sn-tab__num {
  display: inline-grid;
  grid-template-columns: 1fr;
  overflow: hidden;
  opacity: 1;
  margin-right: 6px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition:
    grid-template-columns 300ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
    margin-right 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.sn-tab__num-inner {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
}

.sn-tab--active .sn-tab__num {
  grid-template-columns: 0fr;
  opacity: 0;
  margin-right: 0;
}

.sn-tab__title {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition:
    font-size 340ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 160ms ease;
}

.sn-tab--active .sn-tab__title {
  font-size: 28px;
}

.sn-tab--inactive:hover .sn-tab__label {
  opacity: 0.72;
}
@media (max-width: 639px) {
  .sn-nav {
    padding-top: 12px;
  }
  .sn-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 0;
  }
  .sn-topline {
    display: flex;
    width: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
  }
  .sn-pill {
    margin-bottom: 0;
  }
  .sn-track {
    width: 100%;
    box-sizing: border-box;
    padding: 0 10px 1px;
    margin-bottom: -1px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .sn-track::-webkit-scrollbar {
    display: none;
  }
  .sn-tab {
    flex: 1 1 auto;
  }
  .sn-tab--active {
    flex: 1.35 1 auto;
    height: 44px;
    padding: 0 10px;
    margin: 0 2px;
  }
  .sn-tab--active:first-child {
    margin-left: 0;
  }
  .sn-tab--active:last-child {
    margin-right: 0;
  }
  .sn-tab--inactive {
    height: 36px;
    padding: 0 6px 0 12px;
  }
  .sn-tab--inactive:first-child {
    padding-left: 10px;
  }
  .sn-tab__bg {
    border-radius: 12px 0 0 0;
  }
  .sn-tab--active .sn-tab__bg {
    border-radius: 16px 16px 0 0;
  }
  .sn-ear {
    width: 10px;
    height: 10px;
  }
  .sn-shoulder {
    width: 12px;
  }
  .sn-tab__num {
    display: none;
  }
  .sn-tab__title {
    font-size: clamp(9.5px, 2.7vw, 11px);
    letter-spacing: 0.01em;
  }
  .sn-tab--active .sn-tab__title {
    font-size: clamp(12px, 3.4vw, 15px);
    letter-spacing: 0.02em;
  }
}
`;
