import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionNav from './components/SectionNav';
import WorkPage from './pages/WorkPage';
import ArchivePage from './pages/ArchivePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
	const location = useLocation();
	const isHome = location.pathname === '/';

	return (
		<LayoutGroup>
			<div className='min-h-screen bg-[#f4f4f4] text-[#111111]'>
				{/* Header / SectionNav va Hero bir vaqtda almashadi -> layoutId silliq uchadi */}
				{isHome ? (
					<>
						<Header />
						<Hero />
					</>
				) : (
					<SectionNav />
				)}

				{/* Faqat ichki sahifa kontenti AnimatePresence bilan yumshoq almashadi */}
				<AnimatePresence mode='wait'>
					<Routes key='{location.pathname}' location='{location}'>
						<Route element='{null}' path='/' />
						<Route path='/work' element={<WorkPage />} />
						<Route path='/archive' element={<ArchivePage />} />
						<Route path='/about' element={<AboutPage />} />
						<Route path='/contact' element={<ContactPage />} />
					</Routes>
				</AnimatePresence>
			</div>
		</LayoutGroup>
	);
}
