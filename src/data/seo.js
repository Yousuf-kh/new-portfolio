export const SITE_URL = 'https://yousuf.uz';
export const DEFAULT_LANG = 'uz';
export const DEFAULT_OG_IMAGE = '/og-cover.jpg'; // public/og-cover.jpg (1200x630)

export const SITE_META = {
	uz: {
		siteName: 'Yusuf Khamdamov',
		locale: 'uz_UZ',
		alternateLocale: 'ru_RU',
		author: 'Yusuf Khamdamov',
		jobTitle: 'Full-Stack Developer va Dasturlash Mentori',
		homeLabel: 'Bosh sahifa',
		workLabel: 'Loyihalar',
	},
	ru: {
		siteName: 'Юсуф Хамдамов',
		locale: 'ru_RU',
		alternateLocale: 'uz_UZ',
		author: 'Юсуф Хамдамов',
		jobTitle: 'Full-Stack разработчик и ментор по программированию',
		homeLabel: 'Главная',
		workLabel: 'Проекты',
	},
};

export const PAGES_SEO = {
	home: {
		path: '/',
		ogType: 'website',
		ogImage: DEFAULT_OG_IMAGE,
		schemaType: 'home',
		uz: {
			title: 'Yusuf Khamdamov — Full-Stack Developer va Mentor | Toshkent',
			description:
				'Yusuf Khamdamov — Toshkentlik Full-Stack dasturchi va CoddyCamp mentori. React, Next.js, Node.js va Three.js asosidagi veb-loyihalar portfoliosi.',
			keywords:
				'Yusuf Khamdamov, Full-Stack dasturchi Toshkent, React developer Uzbekistan, dasturlash mentori, portfolio, Next.js, Node.js, Three.js, veb-sayt yaratish',
		},
		ru: {
			title: 'Юсуф Хамдамов — Full-Stack разработчик и ментор | Ташкент',
			description:
				'Юсуф Хамдамов — Full-Stack разработчик и ментор по программированию в Ташкенте. Портфолио проектов на React, Next.js, Node.js и Three.js.',
			keywords:
				'Юсуф Хамдамов, Full-Stack разработчик Ташкент, React разработчик Узбекистан, ментор по программированию, портфолио разработчика, создание сайтов Ташкент',
		},
	},

	work: {
		path: '/work',
		ogType: 'website',
		ogImage: DEFAULT_OG_IMAGE,
		schemaType: 'collection',
		uz: {
			title: 'Tanlangan loyihalar (Work) — Yusuf Khamdamov',
			description:
				'Yusuf Khamdamov yaratgan veb-ilovalar va saytlar: Humo Arena 3D, Online Shaxmat, Quiz, Master-klass, Ismoil-me, Shibuya Station va Havodagi torlar.',
			keywords:
				'Yusuf Khamdamov loyihalari, veb portfolio, Humo Arena 3D, Online Shaxmat, React loyihalar, Next.js keyslar, frontend portfolio Toshkent',
		},
		ru: {
			title: 'Проекты и кейсы (Work) — Юсуф Хамдамов',
			description:
				'Избранные проекты Юсуфа Хамдамова: Humo Arena 3D, Online Shaxmat, Quiz, Master-klass, Ismoil-me, Shibuya Station и «Струны из воздуха» — обзор, функции и стек.',
			keywords:
				'проекты Юсуфа Хамдамова, кейсы веб-разработки, Humo Arena 3D, онлайн шахматы Supabase, React портфолио, лендинги и веб-приложения',
		},
	},

	archive: {
		path: '/archive',
		ogType: 'website',
		ogImage: DEFAULT_OG_IMAGE,
		schemaType: 'archive',
		uz: {
			title: 'Arxiv (2024–2026) — Yusuf Khamdamov',
			description:
				'Yusuf Khamdamovning 2024–2026 yillardagi veb-eksperimentlari, UI prototiplari, animatsiyalar va kichik dasturlash ishlari arxivi.',
			keywords:
				'dasturlash arxivi, UI eksperimentlar, frontend prototiplar, web animatsiyalar, GSAP, Framer Motion, Yusuf Khamdamov archive',
		},
		ru: {
			title: 'Архив работ и экспериментов (2024–2026) — Юсуф Хамдамов',
			description:
				'Архив работ Юсуфа Хамдамова за 2024–2026 годы: UI-эксперименты, прототипы интерфейсов, веб-анимации и мини-проекты.',
			keywords:
				'архив веб-работ, UI эксперименты, прототипы интерфейсов, веб-анимации, Framer Motion, GSAP, Юсуф Хамдамов',
		},
	},

	about: {
		path: '/about',
		ogType: 'profile',
		ogImage: '/og-cover.jpg',
		schemaType: 'about',
		uz: {
			title: 'Men haqimda — Yusuf Khamdamov | Full-Stack Developer',
			description:
				'Yusuf Khamdamov — 5+ yillik tajribaga ega Full-Stack dasturchi va Toshkentdagi CoddyCamp katta mentori. Stek: React, Next.js, Node.js, MongoDB.',
			keywords:
				'Yusuf Khamdamov haqida, CoddyCamp mentor, Full-Stack dasturchi O‘zbekiston, React mentor Toshkent, dasturchi rezyume',
		},
		ru: {
			title: 'Обо мне — Юсуф Хамдамов | Full-Stack разработчик',
			description:
				'Юсуф Хамдамов — Full-Stack разработчик и старший ментор CoddyCamp в Ташкенте с опытом 5+ лет. Стек: React, Next.js, Node.js, MongoDB.',
			keywords:
				'о Юсуфе Хамдамове, ментор CoddyCamp, Full-Stack разработчик Ташкент, преподаватель программирования, резюме разработчика',
		},
	},

	contact: {
		path: '/contact',
		ogType: 'website',
		ogImage: DEFAULT_OG_IMAGE,
		schemaType: 'contact',
		uz: {
			title: 'Bog‘lanish — Yusuf Khamdamov | Toshkent / Remote',
			description:
				'Veb-sayt yaratish, Full-Stack loyiha yoki dasturlash bo‘yicha maslahat uchun Yusuf Khamdamov bilan bog‘laning. Toshkent va masofaviy hamkorlik.',
			keywords:
				'Yusuf Khamdamov bog‘lanish, dasturchi buyurtma Toshkent, sayt yaratishga buyurtma, freelance developer Uzbekistan, Telegram kh_yousuf',
		},
		ru: {
			title: 'Контакты — Юсуф Хамдамов | Ташкент / Удалённо',
			description:
				'Свяжитесь с Юсуфом Хамдамовым по вопросам разработки сайтов, Full-Stack проектов и менторства. Работа в Ташкенте и удалённо.',
			keywords:
				'контакты Юсуфа Хамдамова, заказать сайт в Ташкенте, фриланс Full-Stack разработчик, менторство программирование, kh_yousuf',
		},
	},

	notFound: {
		path: '/404',
		noindex: true,
		ogType: 'website',
		ogImage: DEFAULT_OG_IMAGE,
		uz: {
			title: 'Sahifa topilmadi (404) — Yusuf Khamdamov',
			description: 'So‘ralgan sahifa topilmadi. Bosh sahifa yoki loyihalar bo‘limiga qayting.',
			keywords: '',
		},
		ru: {
			title: 'Страница не найдена (404) — Юсуф Хамдамов',
			description: 'Запрошенная страница не найдена. Вернитесь на главную или в раздел проектов.',
			keywords: '',
		},
	},
};

export const PROJECTS_SEO = {
	'humo-arena-3d': {
		path: '/work/humo-arena-3d',
		ogImage: '/og/humo-arena-3d.jpg',
		uz: {
			title: 'Humo Arena 3D — Interaktiv 3D joy tanlash | Yusuf Khamdamov',
			description:
				'Toshkentdagi Humo Arena uchun Three.js asosidagi 3D konsept: tribuna va o‘rindiq tanlash, joydan ko‘rinish, VIP-lojalar, kun va tun rejimi.',
			keywords:
				'Humo Arena 3D, Three.js Toshkent, WebGL, 3D joy tanlash, Blender 3D sayt, interaktiv arena',
		},
		ru: {
			title: 'Humo Arena 3D — Интерактивный 3D-выбор мест | Юсуф Хамдамов',
			description:
				'3D-концепт Humo Arena в Ташкенте на Three.js: выбор трибуны и места, вид с кресла, VIP-ложи, режимы дня и ночи.',
			keywords:
				'Humo Arena 3D, Three.js Ташкент, WebGL, 3D выбор мест, интерактивная арена, Blender',
		},
	},

	'online-shaxmat': {
		path: '/work/online-shaxmat',
		ogImage: '/og/online-shaxmat.jpg',
		uz: {
			title: 'Online Shaxmat — Real vaqtli multiplayer o‘yin | Yusuf Khamdamov',
			description:
				'Supabase va Vercel asosida yaratilgan real vaqt rejimidagi onlayn multiplayer shaxmat veb-ilovasi. Loyiha tafsilotlari va imkoniyatlari.',
			keywords:
				'Online Shaxmat, brauzer shaxmat o‘yini, multiplayer chess Supabase, real-time web game, Vercel, Yusuf Khamdamov',
		},
		ru: {
			title: 'Online Shaxmat — Онлайн-шахматы в реальном времени | Юсуф Хамдамов',
			description:
				'Браузерные онлайн-шахматы с мультиплеером в реальном времени на базе Supabase и Vercel. Описание проекта, функции и стек.',
			keywords:
				'онлайн шахматы, мультиплеер игра в браузере, Supabase realtime, шахматы на вебе, Vercel, Юсуф Хамдамов',
		},
	},

	quiz: {
		path: '/work/quiz',
		ogImage: '/og/quiz.jpg',
		uz: {
			title: 'Quiz — Interaktiv test va viktorina ilovasi | Yusuf Khamdamov',
			description:
				'Bilimni tekshirish va natijalarni tezkor hisoblash uchun yaratilgan Quiz veb-ilovasi. Loyiha ko‘rinishi va funksiyalari.',
			keywords:
				'Quiz ilovasi, interaktiv test, viktorina veb-ilova, frontend loyiha, Yusuf Khamdamov',
		},
		ru: {
			title: 'Quiz — Интерактивное приложение-викторина | Юсуф Хамдамов',
			description:
				'Интерактивное веб-приложение Quiz для проверки знаний и подсчёта результатов. Обзор интерфейса и возможностей проекта.',
			keywords:
				'Quiz приложение, интерактивный тест, веб-викторина, фронтенд проект, Юсуф Хамдамов',
		},
	},

	'master-klass': {
		path: '/work/master-klass',
		ogImage: '/og/master-klass.jpg',
		uz: {
			title: 'Master-klass — Grafik dizayn lending sahifasi | Yusuf Khamdamov',
			description:
				'Ismoil Mahmudjonovning grafik dizayn bo‘yicha bepul master-klassi uchun React va Tailwind CSS da yig‘ilgan qorong‘u temadagi lending.',
			keywords:
				'Master-klass lending, grafik dizayn sayt, React Tailwind CSS landing page, Ismoil Mahmudjonov, dark mode lending',
		},
		ru: {
			title: 'Master-klass — Лендинг мастер-класса по дизайну | Юсуф Хамдамов',
			description:
				'Тёмный лендинг на React и Tailwind CSS для бесплатного мастер-класса Исмоила Махмуджонова по графическому дизайну с каруселью работ.',
			keywords:
				'лендинг мастер-класс, сайт графический дизайн, React Tailwind CSS лендинг, тёмный дизайн сайта, Исмоил Махмуджонов',
		},
	},

	'ismoil-me': {
		path: '/work/ismoil-me',
		ogImage: '/og/ismoil-me.jpg',
		uz: {
			title: 'Ismoil-me — Grafik dizayner portfoliosi | Yusuf Khamdamov',
			description:
				'Ismoil Mahmudjonov uchun React va Tailwind CSS asosida yaratilgan shaxsiy brend va ishlar namoyishi portfoliysi.',
			keywords:
				'Ismoil-me, grafik dizayner portfolio, React portfolio sayt, Tailwind CSS, shaxsiy brend veb-sayti',
		},
		ru: {
			title: 'Ismoil-me — Сайт-портфолио дизайнера | Юсуф Хамдамов',
			description:
				'Персональный сайт-портфолио для графического дизайнера Исмоила Махмуджонова на React и Tailwind CSS.',
			keywords:
				'Ismoil-me, портфолио графического дизайнера, сайт на React, Tailwind CSS, личный бренд сайт',
		},
	},

	shibuya: {
		path: '/work/shibuya',
		ogImage: '/og/shibuya.jpg',
		uz: {
			title: 'Shibuya Station — Piksel-art veb-sayti | Yusuf Khamdamov',
			description:
				'Yapon va anime madaniyatidan ilhomlangan Shibuya Station piksel-art kolleksiyasi hamda Haru qahramoni uchun taqdimot sayti.',
			keywords:
				'Shibuya Station, piksel-art veb-sayt, anime uslubidagi sayt, Haru, Web3 landing page, Yusuf Khamdamov',
		},
		ru: {
			title: 'Shibuya Station — Промо-сайт пиксель-арт коллекции | Юсуф Хамдамов',
			description:
				'Промо-сайт пиксель-арт коллекции Shibuya Station в стиле аниме и японской культуры: история Haru, разделы Capital и Incubator.',
			keywords:
				'Shibuya Station, сайт пиксель-арт коллекции, аниме веб-дизайн, Haru, Web3 лендинг, Юсуф Хамдамов',
		},
	},

	'air-strings': {
		path: '/work/air-strings',
		ogImage: '/og/air-strings.jpg',
		uz: {
			title: 'Havodagi torlar — Qo‘l bilan chalinadigan asbob | Yusuf Khamdamov',
			description:
				'Veb-kamera oldida qo‘l harakati bilan chalinadigan brauzerdagi musiqa asbobi. MediaPipe, Canvas va Web Audio API asosida yaratilgan.',
			keywords:
				'Havodagi torlar, qo‘l harakatini kuzatish, MediaPipe, Web Audio API, interaktiv musiqa, Yusuf Khamdamov',
		},
		ru: {
			title: 'Струны из воздуха — Музыка руками через камеру | Юсуф Хамдамов',
			description:
				'Музыкальный инструмент в браузере, на котором играют руками перед веб-камерой. Сделан на MediaPipe, Canvas и Web Audio API.',
			keywords:
				'струны из воздуха, отслеживание рук, MediaPipe, Web Audio API, интерактивная музыка, Юсуф Хамдамов',
		},
	},
};

export function getPageSeo(pageKey, lang = DEFAULT_LANG) {
	const entry = PAGES_SEO[pageKey] || PAGES_SEO.notFound;
	const safeLang = lang === 'ru' ? 'ru' : 'uz';
	const text = entry[safeLang] || entry.uz;

	return {
		...text,
		path: entry.path,
		ogImage: entry.ogImage || DEFAULT_OG_IMAGE,
		ogType: entry.ogType || 'website',
		schemaType: entry.schemaType,
		noindex: Boolean(entry.noindex),
		lang: safeLang,
	};
}

export function getProjectSeo(project, lang = DEFAULT_LANG) {
	const safeLang = lang === 'ru' ? 'ru' : 'uz';
	if (!project) return getPageSeo('notFound', safeLang);

	const entry = PROJECTS_SEO[project.id];
	if (entry) {
		const text = entry[safeLang] || entry.uz;
		return {
			...text,
			path: entry.path,
			ogImage: entry.ogImage || project.images?.[0] || DEFAULT_OG_IMAGE,
			ogType: 'article',
			schemaType: 'project',
			project,
			noindex: false,
			lang: safeLang,
		};
	}

	return {
		title: `${project.title} — ${SITE_META[safeLang].siteName}`,
		description: project.summary || project.overview || '',
		keywords: (project.stack || []).join(', '),
		path: `/work/${project.id}`,
		ogImage: project.images?.[0] || DEFAULT_OG_IMAGE,
		ogType: 'article',
		schemaType: 'project',
		project,
		noindex: false,
		lang: safeLang,
	};
}
