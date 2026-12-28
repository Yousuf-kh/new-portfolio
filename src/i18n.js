import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import uz from './locales/uz.json';
import ru from './locales/ru.json';

let initialLanguage = 'uz';

if (typeof window !== 'undefined') {
	try {
		const savedLanguage = window.localStorage.getItem('site-language');
		if (savedLanguage === 'uz' || savedLanguage === 'ru') initialLanguage = savedLanguage;
	} catch {
		// Local storage may be unavailable in private browsing contexts.
	}
}

i18n.use(initReactI18next).init({
	resources: {
		uz: { translation: uz },
		ru: { translation: ru },
	},
	lng: initialLanguage,
	fallbackLng: 'uz',
	supportedLngs: ['uz', 'ru'],
	interpolation: { escapeValue: false },
	initImmediate: false,
});

export default i18n;
