import React, { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LayoutGroup, motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionNav from './components/SectionNav';
import PageLoader from './components/PageLoader';
import WorkPage from './pages/WorkPage';
import ProjectPage from './pages/ProjectPage';
import ArchivePage from './pages/ArchivePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
	const location = useLocation();
	const prevPathRef = useRef(location.pathname);
	const [loaderDone, setLoaderDone] = useState(false);

	const isHome = location.pathname === '/';
	const cameFromInner = isHome && prevPathRef.current !== '/';

	useEffect(() => {
		prevPathRef.current = location.pathname;
	}, [location.pathname]);

	return (
		<>
			{!loaderDone && <PageLoader onDone={() => setLoaderDone(true)} />}

			<LayoutGroup>
				{isHome ? (
					<>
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
					<Route path='/contact' element={<ContactPage ready={loaderDone} />} />
				</Routes>
			</LayoutGroup>
		</>
	);
}
