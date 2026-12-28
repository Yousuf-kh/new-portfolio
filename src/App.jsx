import React, { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LayoutGroup, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionNav from './components/SectionNav';
import Seo from './components/Seo';
import { getPageSeo } from './data/seo';
import WorkPage from './pages/WorkPage';
import ArchivePage from './pages/ArchivePage';
import AboutPage from './pages/AboutPage';
import ProjectPage from './pages/ProjectPage';
import ContactPage from './pages/ContactPage';

export default function App() {
	const location = useLocation();
	const { i18n } = useTranslation();
	const lang = i18n.resolvedLanguage || i18n.language || 'uz';
	const prevPathRef = useRef(location.pathname);
	const isHome = location.pathname === '/';
	const cameFromInner = isHome && prevPathRef.current !== '/';

	useEffect(() => {
		prevPathRef.current = location.pathname;
	}, [location.pathname]);

	return (
		<LayoutGroup>
			{isHome ? (
				<>
					<Seo {...getPageSeo('home', lang)} />
					<motion.div
						initial={cameFromInner ? { opacity: 0, y: -12 } : false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
					>
						<Header />
					</motion.div>
					<Hero skipReturnFlight={cameFromInner} />
				</>
			) : (
				<SectionNav />
			)}

			<Routes location={location} key={location.pathname}>
				<Route path='/' element={null} />
				<Route path='/work' element={<WorkPage />} />
				<Route path='/work/:id' element={<ProjectPage />} />
				<Route path='/archive' element={<ArchivePage />} />
				<Route path='/about' element={<AboutPage />} />
				<Route path='/contact' element={<ContactPage />} />
			</Routes>
		</LayoutGroup>
	);
}
