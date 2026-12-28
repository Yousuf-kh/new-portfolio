import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageShell from '../components/PageShell';
import { ScrambleHeading } from '../components/ScrambleHeading';
import Seo from '../components/Seo';
import { getPageSeo } from '../data/seo';

export default function ContactPage() {
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const [sent, setSent] = useState(false);

	const handleSubmit = e => {
		e.preventDefault();
		setSent(true);
	};

	return (
		<PageShell>
			<Seo {...getPageSeo('contact', lang)} />
			<div className='mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
				<ScrambleHeading text={t('contact.heading')} className='text-4xl font-medium md:text-6xl' />
				<div className='font-mono text-xs uppercase tracking-[0.14em] text-[#111111]/75'>
					{t('contact.location')}
				</div>
			</div>

			<div className='grid gap-10 md:grid-cols-12'>
				<div className='space-y-4 font-mono text-xs uppercase tracking-[0.14em] md:col-span-5'>
					<a
						href='https://github.com/Yousuf-kh'
						target='_blank'
						rel='noreferrer'
						className='block border border-[#111111] bg-[#F9CDDC]/55 px-4 py-3 transition-transform hover:-translate-y-0.5'
					>
						{t('contact.github')}
					</a>
				</div>

				<form onSubmit={handleSubmit} className='space-y-4 md:col-span-7'>
					<input
						type='text'
						required
						placeholder={t('contact.namePlaceholder')}
						aria-label={t('contact.namePlaceholder')}
						className='w-full border border-[#111111] bg-white px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] focus:outline-none'
					/>
					<textarea
						rows={4}
						required
						placeholder={t('contact.messagePlaceholder')}
						aria-label={t('contact.messagePlaceholder')}
						className='w-full border border-[#111111] bg-white px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] focus:outline-none'
					/>
					<button
						type='submit'
						className='border border-[#111111] bg-[#111111] px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5'
					>
						{sent ? t('contact.sent') : t('contact.send')}
					</button>
				</form>
			</div>
		</PageShell>
	);
}
