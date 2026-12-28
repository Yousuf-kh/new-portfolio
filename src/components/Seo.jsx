import { useEffect } from 'react';
import { DEFAULT_LANG, DEFAULT_OG_IMAGE, SITE_META, SITE_URL } from '../data/seo';
import { PROJECTS } from '../data/projects';

// Agar App.jsx da /ru/... route'larini alohida yoqsangiz, buni true qiling
const USE_RU_ROUTES = false;

function toAbsoluteUrl(value) {
	if (!value) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
	if (value.startsWith('http://') || value.startsWith('https://')) return value;
	return `${SITE_URL}${value.startsWith('/') ? value : `/${value}`}`;
}

function normalizePath(path = '/') {
	if (!path || path === '/') return '/';
	const clean = path.startsWith('/') ? path : `/${path}`;
	return clean.replace(/\/+$/, '');
}

function buildLocalizedUrl(path, lang) {
	const clean = normalizePath(path);
	if (!USE_RU_ROUTES || lang === 'uz') return `${SITE_URL}${clean}`;
	return clean === '/' ? `${SITE_URL}/ru` : `${SITE_URL}/ru${clean}`;
}

function setMeta(attr, key, content) {
	if (content === undefined || content === null || content === '') {
		document.head.querySelector(`meta[${attr}="${key}"][data-seo-managed="true"]`)?.remove();
		return;
	}
	let el = document.head.querySelector(`meta[${attr}="${key}"]`);
	if (!el) {
		el = document.createElement('meta');
		el.setAttribute(attr, key);
		document.head.appendChild(el);
	}
	el.setAttribute('content', String(content));
	el.setAttribute('data-seo-managed', 'true');
}

function setLink(rel, href, extra = {}) {
	const selector = extra.hreflang
		? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
		: `link[rel="${rel}"]`;
	let el = document.head.querySelector(selector);
	if (!el) {
		el = document.createElement('link');
		el.setAttribute('rel', rel);
		Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
		document.head.appendChild(el);
	}
	el.setAttribute('href', href);
	el.setAttribute('data-seo-managed', 'true');
}

function buildJsonLd({ schemaType, title, description, path, lang, ogImage, project }) {
	const meta = SITE_META[lang];
	const pageUrl = buildLocalizedUrl(path, lang);

	const personNode = {
		'@type': 'Person',
		'@id': `${SITE_URL}/#person`,
		name: 'Yusuf Khamdamov',
		alternateName: 'Юсуф Хамдамов',
		url: SITE_URL,
		jobTitle: meta.jobTitle,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Tashkent',
			addressCountry: 'UZ',
		},
		worksFor: {
			'@type': 'Organization',
			name: 'CoddyCamp',
		},
		sameAs: ['https://github.com/Yousuf-kh', 'https://t.me/kh_yousuf'],
	};

	if (schemaType === 'home') {
		return {
			'@context': 'https://schema.org',
			'@graph': [
				personNode,
				{
					'@type': 'WebSite',
					'@id': `${SITE_URL}/#website`,
					url: SITE_URL,
					name: meta.siteName,
					description,
					inLanguage: ['uz', 'ru'],
					publisher: { '@id': `${SITE_URL}/#person` },
				},
			],
		};
	}

	if (schemaType === 'about') {
		return {
			'@context': 'https://schema.org',
			'@graph': [
				personNode,
				{
					'@type': 'AboutPage',
					url: pageUrl,
					name: title,
					description,
					inLanguage: lang,
					mainEntity: { '@id': `${SITE_URL}/#person` },
				},
			],
		};
	}

	if (schemaType === 'collection') {
		return {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			url: pageUrl,
			name: title,
			description,
			inLanguage: lang,
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: PROJECTS.map((item, idx) => ({
					'@type': 'ListItem',
					position: idx + 1,
					name: item.title,
					url: buildLocalizedUrl(`/work/${item.id}`, lang),
				})),
			},
		};
	}

	if (schemaType === 'archive') {
		return {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			url: pageUrl,
			name: title,
			description,
			inLanguage: lang,
		};
	}

	if (schemaType === 'contact') {
		return {
			'@context': 'https://schema.org',
			'@type': 'ContactPage',
			url: pageUrl,
			name: title,
			description,
			inLanguage: lang,
		};
	}

	if (schemaType === 'project' && project) {
		return {
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'CreativeWork',
					name: project.title,
					description,
					url: pageUrl,
					image: toAbsoluteUrl(ogImage),
					inLanguage: lang,
					author: { '@id': `${SITE_URL}/#person` },
					keywords: (project.stack || []).join(', '),
					...(project.year ? { datePublished: String(project.year) } : {}),
					...(project.url ? { sameAs: project.url } : {}),
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{
							'@type': 'ListItem',
							position: 1,
							name: meta.homeLabel,
							item: buildLocalizedUrl('/', lang),
						},
						{
							'@type': 'ListItem',
							position: 2,
							name: meta.workLabel,
							item: buildLocalizedUrl('/work', lang),
						},
						{
							'@type': 'ListItem',
							position: 3,
							name: project.title,
							item: pageUrl,
						},
					],
				},
			],
		};
	}

	return null;
}

export default function Seo({
	title,
	description,
	keywords = '',
	path = '/',
	ogImage = DEFAULT_OG_IMAGE,
	ogType = 'website',
	lang = DEFAULT_LANG,
	noindex = false,
	schemaType,
	project,
}) {
	useEffect(() => {
		const safeLang = lang === 'ru' ? 'ru' : 'uz';
		const meta = SITE_META[safeLang];
		const canonicalUrl = buildLocalizedUrl(path, safeLang);
		const imageUrl = toAbsoluteUrl(ogImage);

		document.documentElement.lang = safeLang;
		document.title = title;

		setMeta('name', 'description', description);
		setMeta('name', 'keywords', keywords);
		setMeta('name', 'author', meta.author);
		setMeta(
			'name',
			'robots',
			noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1',
		);

		// Open Graph (Telegram, Facebook, LinkedIn preview)
		setMeta('property', 'og:site_name', meta.siteName);
		setMeta('property', 'og:type', ogType);
		setMeta('property', 'og:title', title);
		setMeta('property', 'og:description', description);
		setMeta('property', 'og:url', canonicalUrl);
		setMeta('property', 'og:image', imageUrl);
		setMeta('property', 'og:locale', meta.locale);
		setMeta('property', 'og:locale:alternate', meta.alternateLocale);

		// Twitter / X Card
		setMeta('name', 'twitter:card', 'summary_large_image');
		setMeta('name', 'twitter:title', title);
		setMeta('name', 'twitter:description', description);
		setMeta('name', 'twitter:image', imageUrl);

		// Canonical
		if (!noindex) {
			setLink('canonical', canonicalUrl);
		} else {
			document.head.querySelector('link[rel="canonical"][data-seo-managed="true"]')?.remove();
		}

		// hreflang (faqat USE_RU_ROUTES = true bo'lganda yoqiladi)
		document.head
			.querySelectorAll('link[rel="alternate"][data-seo-managed="true"]')
			.forEach(node => node.remove());

		if (!noindex && USE_RU_ROUTES) {
			setLink('alternate', buildLocalizedUrl(path, 'uz'), { hreflang: 'uz' });
			setLink('alternate', buildLocalizedUrl(path, 'ru'), { hreflang: 'ru' });
			setLink('alternate', buildLocalizedUrl(path, 'uz'), { hreflang: 'x-default' });
		}

		// JSON-LD Schema.org
		const existingLd = document.getElementById('seo-jsonld');
		const jsonLd = noindex
			? null
			: buildJsonLd({
					schemaType,
					title,
					description,
					path,
					lang: safeLang,
					ogImage,
					project,
				});

		if (jsonLd) {
			const script = existingLd || document.createElement('script');
			script.id = 'seo-jsonld';
			script.type = 'application/ld+json';
			script.textContent = JSON.stringify(jsonLd);
			if (!existingLd) document.head.appendChild(script);
		} else if (existingLd) {
			existingLd.remove();
		}
	}, [title, description, keywords, path, ogImage, ogType, lang, noindex, schemaType, project]);

	return null;
}
