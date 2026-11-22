'use client';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import { Lang } from '@/lib/lang';
import type { ProjectsData } from '@/lib/projectNames';
import dict from '@/content/dict.json';

type Props = {
	children: ReactNode;
	lang: Lang;
	homeHref: `/${Lang}/`;
	sections: ProjectsData[];
};

const AppShell = ({ children, lang, homeHref, sections }: Props) => {
	const [navOpen, setNavOpen] = useState(false);
	const pathname = usePathname();
	const triggerRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		setNavOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (!navOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [navOpen]);

	useEffect(() => {
		const desktop = window.matchMedia('(min-width: 1024px)');
		const onChange = () => {
			if (desktop.matches) setNavOpen(false);
		};
		desktop.addEventListener('change', onChange);
		return () => desktop.removeEventListener('change', onChange);
	}, []);

	const openNav = () => {
		triggerRef.current = document.activeElement as HTMLElement;
		setNavOpen(true);
	};

	const closeNav = () => {
		setNavOpen(false);
		triggerRef.current?.focus();
	};

	return (
		<>
			<a href='#main' className='skip-link'>
				{dict[lang].skipToContent}
			</a>
			<Header
				lang={lang}
				homeHref={homeHref}
				navOpen={navOpen}
				onToggleNav={navOpen ? closeNav : openNav}
			/>
			<Nav lang={lang} sections={sections} open={navOpen} onClose={closeNav} />
			<main
				id='main'
				tabIndex={-1}
				className='min-w-0 px-4 py-8 focus:outline-none sm:px-6 lg:col-start-2 lg:px-10 lg:py-10'
			>
				<div className='mx-auto w-full max-w-4xl'>{children}</div>
			</main>
			<Footer />
		</>
	);
};

export default AppShell;
