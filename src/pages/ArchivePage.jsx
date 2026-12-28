import React from 'react';
import { useTranslation } from 'react-i18next';
import PageShell from '../components/PageShell';
import { ScrambleHeading } from '../components/ScrambleHeading';
import Seo from '../components/Seo';
import { getPageSeo } from '../data/seo';

export default function ArchivePage() {
	const { i18n, t } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const items = t('archive.items', { returnObjects: true });

	return (
		<PageShell>
			<Seo {...getPageSeo('archive', lang)} />
			<div className='mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
				<ScrambleHeading text={t('archive.heading')} className='text-4xl font-medium md:text-6xl' />
				<p className='max-w-sm font-mono text-xs leading-relaxed text-[#111111]/80'>
					{t('archive.description')}
				</p>
			</div>

			<div className='divide-y divide-[#111111] border-y border-[#111111]'>
				{items.map(item => (
					<div
						key={item.title}
						className='flex flex-col justify-between gap-2 py-5 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:bg-[#FFF1A8]/50 sm:flex-row sm:items-center sm:px-3'
					>
						<div className='flex items-center gap-6'>
							<span className='opacity-60'>{item.year}</span>
							<span className='text-sm font-bold'>{item.title}</span>
						</div>
						<span className='opacity-70'>{item.stack}</span>
					</div>
				))}
			</div>
		</PageShell>
	);
}
