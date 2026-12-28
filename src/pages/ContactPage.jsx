import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ScrambleHeading } from '../components/ScrambleHeading';
import Seo from '../components/Seo';
import { getPageSeo } from '../data/seo';

// O'zingizning haqiqiy emailingiz boshqa bo'lsa, shu yerda almashtiring
const CONTACT_EMAIL = 'hello@yousuf.uz';

const SOCIAL_LINKS = [
	{ label: 'TELEGRAM', href: 'https://t.me/kh_yousuf' },
	{ label: 'GITHUB', href: 'https://github.com/Yousuf-kh' },
	// LinkedIn yoki Instagram havolangiz bo'lsa izohdan ochib qo'ying:
	// { label: 'LINKEDIN', href: 'https://linkedin.com/in/...' },
	{ label: 'INSTAGRAM', href: 'https://instagram.com/' },
];

const LAST_RECEIPT_KEY = 'yk_last_receipt_id';

const RECEIPT_THEMES = [
	{ id: 'blue', bg: '#CBE9FA', border: '#8BB2C8' },
	{ id: 'pink', bg: '#FCD6E3', border: '#C99AAA' },
	{ id: 'yellow', bg: '#FFF0A6', border: '#CBB865' },
	{ id: 'white', bg: '#FBFBF9', border: '#B7B6B0' },
	{ id: 'peach', bg: '#FFD8C2', border: '#CFA087' },
];

function pickNextReceipt(currentId = null) {
	let lastId = currentId;
	if (!lastId) {
		try {
			lastId = window.sessionStorage.getItem(LAST_RECEIPT_KEY);
		} catch {
			lastId = null;
		}
	}

	const candidates = RECEIPT_THEMES.filter(item => item.id !== lastId);
	const chosen = candidates[Math.floor(Math.random() * candidates.length)];

	try {
		window.sessionStorage.setItem(LAST_RECEIPT_KEY, chosen.id);
	} catch {
		// e'tiborsiz qoldiramiz
	}

	const refNum = Math.floor(100000 + Math.random() * 899999);

	return {
		...chosen,
		ref: `#YK${refNum}`,
		createdAt: new Date(),
	};
}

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

export default function ContactPage({ ready = true }) {
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const connectHeading = t('contact.connectTitle');
	const reducedMotion = usePrefersReducedMotion();
	const [receipt, setReceipt] = useState(() => pickNextReceipt());
	const [printCount, setPrintCount] = useState(0);
	const [typedLen, setTypedLen] = useState(0);
	const [copied, setCopied] = useState(false);
	const [underlineDrawn, setUnderlineDrawn] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setUnderlineDrawn(true), 500);
		return () => clearTimeout(timer);
	}, []);

	// Aloqa sarlavhasi til almashtirilganda ham qayta yoziladi.
	useEffect(() => {
		if (!ready) {
			setTypedLen(0);
			return;
		}
		if (reducedMotion) {
			setTypedLen(connectHeading.length);
			return;
		}

		setTypedLen(0);
		let current = 0;
		let intervalId = null;

		const startId = window.setTimeout(() => {
			intervalId = window.setInterval(() => {
				current += 1;
				setTypedLen(current);
				if (current >= connectHeading.length) {
					window.clearInterval(intervalId);
				}
			}, 62);
		}, 180);

		return () => {
			window.clearTimeout(startId);
			if (intervalId) window.clearInterval(intervalId);
		};
	}, [ready, reducedMotion, connectHeading]);

	const handleReprint = () => {
		setReceipt(prev => pickNextReceipt(prev.id));
		setPrintCount(c => c + 1);
	};

	const handleCopyEmail = () => {
		if (navigator?.clipboard?.writeText) {
			navigator.clipboard
				.writeText(CONTACT_EMAIL)
				.then(() => {
					setCopied(true);
					window.setTimeout(() => setCopied(false), 1600);
				})
				.catch(() => {});
		}
	};

	const typedHeading = connectHeading.slice(0, typedLen);
	const isTyping = ready && typedLen < connectHeading.length && !reducedMotion;
	const receiptCopy = t(`contact.receipts.${receipt.id}`, { returnObjects: true });
	const receiptTimestamp = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'uz-UZ', {
		dateStyle: 'medium',
		timeStyle: 'short',
	}).format(receipt.createdAt);

	return (
		<main className='ct-page'>
			<Seo {...getPageSeo('contact', lang)} />
			<style>{css}</style>

			{/* Qo'lda chizilgan marker chizig'i uchun SVG filtr */}
			<svg width='0' height='0' style={{ position: 'absolute' }} aria-hidden='true'>
				<filter id='ct-rough' x='-5%' y='-20%' width='110%' height='140%'>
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

			{/* Yuqori o'ng burchakdagi kichik stamp belgi */}
			<div className='ct-stamp' aria-hidden='true'>
				<span className='ct-stamp__tiny'>{t('contact.stamp')}</span>
				<div className='ct-stamp__circles'>
					<span>T</span>
					<span>S</span>
					<span>K</span>
				</div>
				<div className='ct-stamp__sub'>
					<span className='ct-stamp__oval'>{t('contact.stampVersion')}</span>
					<span className='ct-stamp__ce'>UZ</span>
				</div>
			</div>

			{/* O'ng chekkadagi vertikal yozuv */}
			<div className='ct-vertical-meta' aria-hidden='true'>
				{t('contact.verticalMeta')}
			</div>

			<div className='ct-container'>
				{/* CHAP USTUN: Sarlavha + Chek */}
				<section className='ct-left'>
					<div className='ct-heading-wrap'>
						<ScrambleHeading text={t('contact.heading')} className='ct-heading' />
						<svg
							viewBox='0 0 420 22'
							preserveAspectRatio='none'
							className={`ct-underline${underlineDrawn ? ' ct-underline--drawn' : ''}`}
							aria-hidden='true'
						>
							<g filter='url(#ct-rough)'>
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

					<div className='ct-receipt-area'>
						<button
							type='button'
							onClick={handleReprint}
							className='ct-receipt-btn'
							title={t('contact.receiptPrintTitle')}
							aria-label={t('contact.receiptPrintLabel')}
						>
							<motion.div
								key={`${receipt.id}-${printCount}`}
								className='ct-receipt'
								style={{
									'--rc-bg': receipt.bg,
									'--rc-border': receipt.border,
								}}
								initial={reducedMotion ? false : { clipPath: 'inset(0% 0% 96% 0%)', opacity: 0.92 }}
								animate={
									ready || reducedMotion
										? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
										: { clipPath: 'inset(0% 0% 96% 0%)', opacity: 0 }
								}
								transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
							>
								{/* Tepa chap burchakdagi qog'oz bukilishi */}
								<span className='ct-receipt__curl' aria-hidden='true' />

								{/* Shtrix-kod */}
								<div className='ct-barcode' aria-hidden='true'>
									{[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2, 1].map((w, i) => (
										<span
											key={i}
											style={{
												width: `${w}px`,
												opacity: i % 3 === 0 ? 0.9 : 0.72,
											}}
										/>
									))}
								</div>

								<p className='ct-receipt__thanks'>
									{t('contact.receiptThanksLine1')}
									<br />
									{t('contact.receiptThanksLine2')}
								</p>

								<div className='ct-receipt__meta'>
									<span>
										{t('contact.referenceNo')} {receipt.ref}
									</span>
									<span>{receiptTimestamp}</span>
								</div>

								<div className='ct-receipt__divider' />
								<div className='ct-receipt__dept'>{receiptCopy.dept}</div>
								<div className='ct-receipt__divider' />

								<div className='ct-receipt__heading'>{receiptCopy.heading}</div>

								<ul className='ct-receipt__rows'>
									{receiptCopy.rows.map(row => (
										<li key={row.label}>
											<span>{row.label}</span>
											<strong>{row.qty}</strong>
										</li>
									))}
								</ul>

								<div className='ct-receipt__divider' />
								<div className='ct-receipt__status'>
									<span>{t('contact.statusLabel')}</span>
									<strong>{receiptCopy.status}</strong>
								</div>
								<div className='ct-receipt__note'>{receiptCopy.note}</div>
								<div className='ct-receipt__divider' />

								{/* Pastki kichik muhr jadvali */}
								<div className='ct-receipt__footer-grid'>
									<div className='ct-rc-cell'>
										<span>{t('contact.stackLabel')}</span>
										<span>REACT + NODE</span>
									</div>
									<div className='ct-rc-cell ct-rc-cell--mid'>
										<span className='ct-rc-globe' aria-hidden='true'>
											✺
										</span>
										<strong className='ct-rc-brand'>
											{receiptCopy.badgeTitle.split('\n').map((line, i) => (
												<React.Fragment key={line}>
													{line}
													{i === 0 && <br />}
												</React.Fragment>
											))}
										</strong>
										<span className='ct-rc-globe' aria-hidden='true'>
											◎
										</span>
									</div>
									<div className='ct-rc-cell'>
										<span>{t('contact.city')}</span>
										<span>2027</span>
									</div>
								</div>
							</motion.div>
						</button>
					</div>
				</section>

				{/* O'NG USTUN: Matn + Havolalar */}
				<section className='ct-right'>
					<div className='ct-copy'>
						<p>{t('contact.intro')}</p>
						<p>{t('contact.availability')}</p>
					</div>

					<div className='ct-connect'>
						<div className='ct-rule' aria-hidden='true' />

						<h2 className='ct-connect__title' aria-label={connectHeading}>
							<span>{typedHeading}</span>
							{isTyping && <span className='ct-caret' aria-hidden='true' />}
						</h2>

						<div className='ct-links'>
							<div className='ct-email-wrap'>
								<a href={`mailto:${CONTACT_EMAIL}`} className='ct-link ct-link--email'>
									{CONTACT_EMAIL}
								</a>
								<button
									type='button'
									onClick={handleCopyEmail}
									className='ct-copy-btn'
									aria-label={t('contact.copyEmail')}
								>
									{copied ? t('contact.copied') : t('contact.copy')}
								</button>
							</div>

							{SOCIAL_LINKS.map(item => (
								<a
									key={item.label}
									href={item.href}
									target='_blank'
									rel='noopener noreferrer'
									className='ct-link'
								>
									{item.label}
								</a>
							))}
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Space+Mono:wght@400;700&display=swap");

.ct-page {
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
  padding: 58px 28px 96px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
}

.ct-container {
  position: relative;
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(300px, 440px) minmax(300px, 540px);
  justify-content: space-between;
  align-items: start;
  gap: 56px 72px;
}

/* ---------- YUQORI O'NG STAMP ---------- */
.ct-stamp {
  position: absolute;
  top: 44px;
  right: 88px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  opacity: 0.9;
  user-select: none;
  pointer-events: none;
}
.ct-stamp__tiny {
  font-size: 6px;
  font-weight: 700;
  letter-spacing: 0.14em;
}
.ct-stamp__circles {
  display: flex;
  align-items: center;
  gap: 3px;
}
.ct-stamp__circles span {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid #111111;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}
.ct-stamp__sub {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ct-stamp__oval {
  padding: 1px 7px;
  border-radius: 9999px;
  border: 1px solid #111111;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.ct-stamp__ce {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

/* ---------- VERTIKAL YOZUV ---------- */
.ct-vertical-meta {
  position: absolute;
  right: 26px;
  bottom: 48px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.2em;
  opacity: 0.82;
  user-select: none;
  pointer-events: none;
}

/* ---------- CHAP USTUN ---------- */
.ct-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.ct-heading-wrap {
  display: inline-block;
  margin-bottom: 48px;
}

.ct-heading {
  margin: 0;
  font-size: clamp(1.9rem, 5.2vw, 3rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.01em;
  color: #111111;
  white-space: nowrap;
}

.ct-underline {
  display: block;
  width: calc(100% + 10px);
  height: 18px;
  margin: 3px 0 0 -4px;
  overflow: visible;
}

.ct-underline path {
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.01;
  opacity: 0;
  transition: stroke-dashoffset 0.45s ease, opacity 0.1s ease;
}

.ct-underline--drawn path {
  stroke-dashoffset: 0;
  opacity: 0.92;
}

.ct-underline--drawn path + path {
  opacity: 0.55;
  transition-delay: 0.25s;
}

/* Chek konteyneri */
.ct-receipt-area {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 18px 0 36px;
}

.ct-receipt-btn {
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  transform: rotate(11deg);
  transform-origin: top center;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  color: inherit;
  text-align: left;
  font-family: inherit;
}

.ct-receipt-btn:hover {
  transform: rotate(8deg) translateY(-4px);
}

.ct-receipt-btn:focus-visible {
  outline: 2px dashed #111111;
  outline-offset: 8px;
}

.ct-receipt {
  position: relative;
  width: 242px;
  padding: 18px 16px 14px;
  box-sizing: border-box;
  background-color: var(--rc-bg);
  background-image: radial-gradient(rgba(17, 17, 17, 0.04) 0.5px, transparent 0.5px);
  background-size: 6px 6px;
  border: 1px solid var(--rc-border);
  box-shadow: 0 22px 34px -20px rgba(17, 17, 17, 0.34);
  color: #111111;
}

/* Tepa chap burchakdagi qog'oz bukilishi */
.ct-receipt__curl {
  position: absolute;
  top: -1px;
  left: -1px;
  width: 26px;
  height: 26px;
  background: linear-gradient(
    135deg,
    #FFFEFA 0%,
    #FFFEFA 46%,
    rgba(255, 255, 255, 0.92) 50%,
    rgba(17, 17, 17, 0.14) 55%,
    transparent 62%
  );
  pointer-events: none;
}

.ct-barcode {
  display: flex;
  align-items: stretch;
  justify-content: center;
  gap: 2px;
  height: 18px;
  margin: 4px auto 12px;
}
.ct-barcode span {
  display: block;
  background: #111111;
}

.ct-receipt__thanks {
  margin: 0 0 10px;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.35;
}

.ct-receipt__meta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 7.5px;
  opacity: 0.78;
  margin-bottom: 10px;
}

.ct-receipt__divider {
  border-top: 1px dashed rgba(17, 17, 17, 0.45);
  margin: 9px 0;
}

.ct-receipt__dept {
  text-align: center;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.8;
}

.ct-receipt__heading {
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin: 12px 0 10px;
}

.ct-receipt__rows {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ct-receipt__rows li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 7.5px;
  letter-spacing: 0.02em;
}
.ct-receipt__rows strong {
  font-weight: 700;
}

.ct-receipt__status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 8.5px;
  margin-bottom: 8px;
}
.ct-receipt__note {
  text-align: center;
  font-size: 7px;
  letter-spacing: 0.03em;
  opacity: 0.75;
}

.ct-receipt__footer-grid {
  display: grid;
  grid-template-rows: auto auto auto;
  border: 1px solid rgba(17, 17, 17, 0.45);
  margin-top: 10px;
}
.ct-rc-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 6px;
  font-size: 6.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
}
.ct-rc-cell--mid {
  border-top: 1px solid rgba(17, 17, 17, 0.45);
  border-bottom: 1px solid rgba(17, 17, 17, 0.45);
  justify-content: space-around;
  padding: 7px 6px;
}
.ct-rc-globe {
  font-size: 16px;
  line-height: 1;
}
.ct-rc-brand {
  text-align: center;
  font-family: "Caveat", cursive;
  font-size: 15px;
  line-height: 0.92;
  letter-spacing: 0.01em;
}

/* ---------- O'NG USTUN ---------- */
.ct-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 450px;
  padding-top: 132px;
}

.ct-copy {
  max-width: 470px;
  display: flex;
  flex-direction: column;
  gap: 34px;
}
.ct-copy p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.72;
  letter-spacing: 0.01em;
  color: #1A1A1A;
}

.ct-redact {
  display: inline-block;
  width: 68px;
  height: 10px;
  background: #111111;
  vertical-align: middle;
  margin: 0 3px 2px;
}
.ct-redact--wide {
  width: 82px;
}

.ct-connect {
  margin-top: 72px;
}

.ct-rule {
  width: 248px;
  max-width: 100%;
  height: 1px;
  background: #111111;
  margin-bottom: 24px;
}

.ct-connect__title {
  margin: 0 0 24px;
  min-height: 1.1em;
  font-size: clamp(1.8rem, 3.2vw, 2.65rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0.04em;
}

.ct-caret {
  display: inline-block;
  width: 0.5ch;
  height: 0.85em;
  background: #111111;
  vertical-align: -0.08em;
  margin-left: 3px;
  animation: ct-blink 680ms steps(2) infinite;
}

@keyframes ct-blink {
  50% { opacity: 0; }
}

.ct-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 32px;
}

.ct-email-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ct-link {
  font-size: 13px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
  transition: border-color 180ms ease, opacity 180ms ease;
}
.ct-link:hover {
  border-bottom-color: #111111;
}

.ct-copy-btn {
  padding: 2px 6px;
  background: transparent;
  border: 1px dashed rgba(17, 17, 17, 0.42);
  color: #111111;
  font-family: inherit;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 160ms ease, background-color 160ms ease;
}
.ct-copy-btn:hover {
  opacity: 1;
  background: #FFF0A6;
}

/* ---------- RESPONSIVE ---------- */
@media (max-width: 960px) {
  .ct-page {
    padding: 44px 22px 84px;
    background-size: 112px 112px;
  }
  .ct-stamp,
  .ct-vertical-meta {
    display: none;
  }
  .ct-container {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .ct-heading-wrap {
    margin-bottom: 28px;
  }
  .ct-receipt-area {
    padding: 12px 0 24px;
  }
  .ct-receipt-btn {
    transform: rotate(6deg);
  }
  .ct-right {
    min-height: 0;
    padding-top: 12px;
  }
  .ct-connect {
    margin-top: 48px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ct-receipt-btn,
  .ct-link,
  .ct-copy-btn {
    transition: none;
  }
  .ct-caret {
    animation: none;
    opacity: 0;
  }
}
`;
