import { useTranslation } from 'react-i18next';

const LANGUAGES = ['uz', 'ru'];

export default function LanguageSwitcher({ className = '' }) {
	const { i18n, t } = useTranslation();
	const currentLanguage = i18n.resolvedLanguage || i18n.language;

	const changeLanguage = language => {
		i18n.changeLanguage(language);
		try {
			window.localStorage.setItem('site-language', language);
		} catch {
			// The selected language still applies for this session if storage is unavailable.
		}
	};

	return (
		<div
			role='group'
			className={`inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-[#111111] bg-white p-1 font-mono text-[10px] font-bold tracking-[0.08em] ${className}`}
			aria-label={t('language.label')}
		>
			{LANGUAGES.map(language => {
				const active = currentLanguage === language;
				return (
					<button
						key={language}
						type='button'
						aria-label={t('language.switchTo', { language: t(`language.${language}`) })}
						aria-pressed={active}
						onClick={() => changeLanguage(language)}
						className={`rounded px-2 py-1.5 uppercase transition-colors ${
							active ? 'bg-[#111111] text-white' : 'text-[#111111] hover:bg-black/10'
						}`}
					>
						{language}
					</button>
				);
			})}
		</div>
	);
}
