import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_OG_IMAGE, PAGES_SEO, PROJECTS_SEO, SITE_META, SITE_URL } from '../src/data/seo.js';

// App.jsx da /ru/... yo'nalishlarini ochsangiz, buni true qiling
const GENERATE_RU_ROUTES = false;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const distIndexPath = path.join(distDir, 'index.html');

const MARKER_RE = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;

function escapeHtml(value = '') {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}

function normalizePath(p = '/') {
	if (!p || p === '/') return '/';
	const clean = p.startsWith('/') ? p : `/${p}`;
	return clean.replace(/\/+$/, '');
}

function buildLocalizedUrl(routePath, lang) {
	const clean = normalizePath(routePath);
	if (lang === 'uz') return `${SITE_URL}${clean}`;
	return clean === '/' ? `${SITE_URL}/ru` : `${SITE_URL}/ru${clean}`;
}

function resolveImage(imagePath) {
	const candidate = imagePath || DEFAULT_OG_IMAGE;

	if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
		return { url: candidate, localPath: null };
	}

	const normalized = candidate.startsWith('/') ? candidate : `/${candidate}`;
	const fullLocal = path.join(publicDir, normalized.slice(1));

	if (!existsSync(fullLocal)) {
		console.warn(`[OG] Rasm topilmadi: public${normalized}`);
		const fallbackNorm = DEFAULT_OG_IMAGE.startsWith('/')
			? DEFAULT_OG_IMAGE
			: `/${DEFAULT_OG_IMAGE}`;
		const fallbackLocal = path.join(publicDir, fallbackNorm.slice(1));

		if (existsSync(fallbackLocal)) {
			return { url: `${SITE_URL}${fallbackNorm}`, localPath: fallbackLocal };
		}
	}

	return { url: `${SITE_URL}${normalized}`, localPath: fullLocal };
}

function guessMimeType(imageUrl) {
	const clean = imageUrl.split('?')[0].toLowerCase();
	if (clean.endsWith('.png')) return 'image/png';
	if (clean.endsWith('.webp')) return 'image/webp';
	if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
	return '';
}

function buildSeoBlock(entry, lang) {
	const meta = SITE_META[lang];
	const text = entry[lang] || entry.uz;
	const pageUrl = buildLocalizedUrl(entry.path, lang);
	const { url: imageUrl } = resolveImage(entry.ogImage);
	const mimeType = guessMimeType(imageUrl);

	const lines = [
		'<!-- SEO:START -->',
		`    <title>${escapeHtml(text.title)}</title>`,
		`    <meta name="description" content="${escapeHtml(text.description)}" />`,
	];

	if (text.keywords) {
		lines.push(`    <meta name="keywords" content="${escapeHtml(text.keywords)}" />`);
	}

	lines.push(
		`    <meta name="author" content="${escapeHtml(meta.author)}" />`,
		`    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
		`    <link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
	);

	if (GENERATE_RU_ROUTES) {
		lines.push(
			`    <link rel="alternate" hreflang="uz" href="${escapeHtml(buildLocalizedUrl(entry.path, 'uz'))}" />`,
			`    <link rel="alternate" hreflang="ru" href="${escapeHtml(buildLocalizedUrl(entry.path, 'ru'))}" />`,
			`    <link rel="alternate" hreflang="x-default" href="${escapeHtml(buildLocalizedUrl(entry.path, 'uz'))}" />`,
		);
	}

	lines.push(
		'',
		'    <!-- Open Graph -->',
		`    <meta property="og:site_name" content="${escapeHtml(meta.siteName)}" />`,
		`    <meta property="og:type" content="${escapeHtml(entry.ogType || 'website')}" />`,
		`    <meta property="og:title" content="${escapeHtml(text.title)}" />`,
		`    <meta property="og:description" content="${escapeHtml(text.description)}" />`,
		`    <meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
		`    <meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
		`    <meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />`,
		`    <meta property="og:image:alt" content="${escapeHtml(text.title)}" />`,
	);

	if (mimeType) {
		lines.push(`    <meta property="og:image:type" content="${escapeHtml(mimeType)}" />`);
	}

	// Faqat rasm haqiqatan 1200x630 bo'lsa (ogWidth/ogHeight berilganda) qo'yiladi
	if (entry.ogWidth && entry.ogHeight) {
		lines.push(
			`    <meta property="og:image:width" content="${escapeHtml(entry.ogWidth)}" />`,
			`    <meta property="og:image:height" content="${escapeHtml(entry.ogHeight)}" />`,
		);
	}

	lines.push(
		`    <meta property="og:locale" content="${escapeHtml(meta.locale)}" />`,
		`    <meta property="og:locale:alternate" content="${escapeHtml(meta.alternateLocale)}" />`,
		'',
		'    <!-- Twitter / X -->',
		`    <meta name="twitter:card" content="summary_large_image" />`,
		`    <meta name="twitter:title" content="${escapeHtml(text.title)}" />`,
		`    <meta name="twitter:description" content="${escapeHtml(text.description)}" />`,
		`    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
		`    <meta name="twitter:image:alt" content="${escapeHtml(text.title)}" />`,
		'    <!-- SEO:END -->',
	);

	return lines.join('\n');
}

function getOutputFile(routePath, lang) {
	const clean = normalizePath(routePath);
	const subPath = lang === 'ru' ? (clean === '/' ? 'ru' : `ru${clean}`) : clean.slice(1);
	return subPath ? path.join(distDir, subPath, 'index.html') : distIndexPath;
}

if (!existsSync(distIndexPath)) {
	console.error('dist/index.html topilmadi. Avval `vite build` ishlating.');
	process.exit(1);
}

const template = readFileSync(distIndexPath, 'utf8');
if (!MARKER_RE.test(template)) {
	console.error('index.html ichida <!-- SEO:START --> ... <!-- SEO:END --> topilmadi.');
	process.exit(1);
}

const entries = [
	...Object.values(PAGES_SEO).filter(page => !page.noindex),
	...Object.values(PROJECTS_SEO).map(proj => ({
		...proj,
		ogType: proj.ogType || 'article',
	})),
];

const langs = GENERATE_RU_ROUTES ? ['uz', 'ru'] : ['uz'];
let generatedCount = 0;

for (const lang of langs) {
	for (const entry of entries) {
		let html = template.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"`);
		html = html.replace(MARKER_RE, buildSeoBlock(entry, lang));

		const outPath = getOutputFile(entry.path, lang);
		mkdirSync(path.dirname(outPath), { recursive: true });
		writeFileSync(outPath, html, 'utf8');
		generatedCount += 1;
	}
}

console.log(`[OG] ${generatedCount} ta sahifa uchun Open Graph HTML yaratildi.`);
