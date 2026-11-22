'use client';
import { useEffect, useState } from 'react';
import { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type Props = { lang: Lang };

const ThemeToggle = ({ lang }: Props) => {
	const [theme, setTheme] = useState<'light' | 'dark'>('light');

	useEffect(() => {
		setTheme(
			document.documentElement.classList.contains('dark') ? 'dark' : 'light'
		);
	}, []);

	const next = theme === 'dark' ? 'light' : 'dark';
	const label =
		next === 'dark'
			? dict[lang].switchToDarkMode
			: dict[lang].switchToLightMode;

	const toggle = () => {
		setTheme(next);
		try {
			localStorage.setItem('theme', next);
		} catch {
			// The theme still applies for this visit if storage is unavailable.
		}
		document.documentElement.classList.toggle('dark', next === 'dark');
	};

	return (
		<button
			type='button'
			onClick={toggle}
			aria-label={label}
			title={label}
			className='inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
		>
			<svg
				xmlns='http://www.w3.org/2000/svg'
				viewBox='0 0 24 24'
				fill='none'
				stroke='currentColor'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
				className='h-5 w-5 dark:hidden'
				aria-hidden='true'
			>
				<path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
			</svg>
			<svg
				xmlns='http://www.w3.org/2000/svg'
				viewBox='0 0 24 24'
				fill='none'
				stroke='currentColor'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
				className='hidden h-5 w-5 dark:block'
				aria-hidden='true'
			>
				<circle cx='12' cy='12' r='4' />
				<path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' />
			</svg>
		</button>
	);
};

export default ThemeToggle;
