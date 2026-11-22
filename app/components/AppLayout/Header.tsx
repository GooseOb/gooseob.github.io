'use client';
import Link from 'next/link';
import LanguageSelect from '@/app/components/LanguageSelect';
import ThemeToggle from '@/app/components/ThemeToggle';
import { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type Props = {
	homeHref: string;
	lang: Lang;
	navOpen: boolean;
	onToggleNav: () => void;
};

const Header = ({ homeHref, lang, navOpen, onToggleNav }: Props) => {
	return (
		<header className='sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-slate-200 bg-white/90 px-3 backdrop-blur supports-[backdrop-filter]:bg-white/75 sm:gap-3 sm:px-4 lg:col-span-2 lg:px-6 dark:border-zinc-800 dark:bg-zinc-950/90 dark:supports-[backdrop-filter]:bg-zinc-950/75'>
			<button
				type='button'
				onClick={onToggleNav}
				aria-label={
					navOpen ? dict[lang].closeProjectsMenu : dict[lang].openProjectsMenu
				}
				aria-expanded={navOpen}
				aria-controls='mobile-projects'
				className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
			>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					strokeLinecap='round'
					className='h-5 w-5'
					aria-hidden='true'
				>
					<path d='M4 6h16M4 12h16M4 18h16' />
				</svg>
			</button>
			<div className='text-lg font-semibold tracking-tight sm:text-xl md:text-2xl'>
				<Link
					href={homeHref}
					className='flex items-center gap-2.5 rounded-lg py-1.5 text-slate-900 no-underline fill-white hover:fill-purple-300 transition-colors dark:text-zinc-100'
					aria-label={`${dict[lang].goHome} — GooseOb’s pages`}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 32 32'
						className='h-8 w-8 shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/20'
						aria-hidden='true'
					>
						<style>
							{
								'.cls-2,.cls-3{fill:none;stroke:#000}.cls-2{stroke-linecap:round;stroke-miterlimit:10;stroke-width:3px}.cls-3{stroke-linejoin:round;stroke-width:2px}'
							}
						</style>
						<circle cx='16' cy='16' r='16' />
						<path className='cls-2' d='M18,3c-5,1.25-4,7-4,7l4,18' />
						<polyline className='cls-3' points='16.5 22 5 20 14.5 12.5' />
						<circle style={{ fill: 'black' }} cx='21' cy='10' r='2' />
					</svg>
					<span className='hidden sm:inline'>GooseOb’s pages</span>
					<span className='max-[379px]:hidden sm:hidden'>GooseOb</span>
				</Link>
			</div>
			<div className='ml-auto flex items-center gap-2'>
				<LanguageSelect value={lang} />
				<ThemeToggle lang={lang} />
			</div>
		</header>
	);
};

export default Header;
