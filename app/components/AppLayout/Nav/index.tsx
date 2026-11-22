'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Details from './Details';
import { Lang } from '@/lib/lang';
import { getSectionLabel } from '@/lib/sectionLabels';
import type { ProjectsData } from '@/lib/projectNames';
import dict from '@/content/dict.json';

type Props = {
	lang: Lang;
	sections: ProjectsData[];
	open: boolean;
	onClose: () => void;
};

const itemClassName =
	'flex items-start gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 no-underline transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white';

const Nav = ({ lang, sections, open, onClose }: Props) => {
	const pathname = usePathname();
	const panelRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const count = sections.reduce(
		(total, section) => total + section.list.length,
		0
	);
	const allProjectsHref = `/${lang}/projects/`;
	const isAllProjectsActive =
		pathname === allProjectsHref || pathname === allProjectsHref.slice(0, -1);

	useEffect(() => {
		if (open) closeRef.current?.focus();
	}, [open]);

	const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			onClose();
			return;
		}
		if (event.key !== 'Tab') return;
		const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled])'
		);
		if (!focusables?.length) return;
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	};

	return (
		<>
			<nav
				aria-label={dict[lang].projectsMenu}
				className='hidden border-r border-slate-200 bg-white lg:sticky lg:top-16 lg:col-start-1 lg:row-start-2 lg:block lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto dark:border-zinc-800 dark:bg-zinc-900'
			>
				<div className='p-3'>
					<Link
						href={allProjectsHref}
						aria-current={isAllProjectsActive ? 'page' : undefined}
						className={
							'mb-2 flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm font-semibold no-underline transition-colors ' +
							(isAllProjectsActive
								? 'bg-violet-50 text-purple-900 dark:bg-purple-950/40 dark:text-purple-100'
								: 'text-slate-900 hover:bg-slate-100 dark:text-zinc-100 dark:hover:bg-zinc-800')
						}
					>
						<span>{dict[lang].allProjects}</span>
						<span className='font-mono text-xs font-normal text-slate-500 dark:text-zinc-400'>
							{count}
						</span>
					</Link>
					<ul className='space-y-1'>
						{sections.map(({ type, list }) => (
							<li key={type}>
								<Details
									summary={getSectionLabel(type, lang)}
									path={`/${lang}/${type}/`}
									list={list}
								/>
							</li>
						))}
					</ul>
				</div>
			</nav>

			{open && (
				<div
					ref={panelRef}
					id='mobile-projects'
					role='dialog'
					aria-modal='true'
					aria-label={dict[lang].projectsMenu}
					onKeyDown={onKeyDown}
					className='fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-slate-200 bg-white p-4 lg:hidden dark:border-zinc-800 dark:bg-zinc-950'
				>
					<div className='flex items-center justify-between gap-4'>
						<span className='text-sm font-semibold text-slate-900 dark:text-zinc-100'>
							{dict[lang].projectsMenu}
						</span>
						<button
							ref={closeRef}
							type='button'
							onClick={onClose}
							aria-label={dict[lang].closeProjectsMenu}
							className='inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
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
								<path d='M6 6l12 12M18 6L6 18' />
							</svg>
						</button>
					</div>

					<div className='mt-4'>
						{sections.map(({ type, list }) => (
							<section key={type} className='mt-6 first:mt-0'>
								<h2 className='px-3 text-xs font-semibold text-slate-500 dark:text-zinc-400'>
									{getSectionLabel(type, lang)}
								</h2>
								<ul className='mt-2 space-y-0.5'>
									{list.map((project) => {
										const href = `/${lang}/${type}/${project.name}/`;
										const isActive =
											pathname === href || pathname === href.slice(0, -1);
										return (
											<li key={project.name}>
												<Link
													href={href}
													onClick={onClose}
													aria-current={isActive ? 'page' : undefined}
													className={
														itemClassName +
														(isActive
															? ' bg-violet-50 font-medium text-purple-900 dark:bg-purple-950/40 dark:text-purple-100'
															: '')
													}
												>
													<span
														aria-hidden='true'
														className={
															'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ' +
															(isActive
																? 'bg-purple-600 dark:bg-purple-400'
																: 'bg-slate-300 dark:bg-zinc-600')
														}
													/>
													<span className='min-w-0 break-words'>
														{project.title}
													</span>
												</Link>
											</li>
										);
									})}
								</ul>
							</section>
						))}
					</div>

					<Link
						href={allProjectsHref}
						onClick={onClose}
						aria-current={isAllProjectsActive ? 'page' : undefined}
						className={
							'mt-8 inline-flex rounded-md px-3 py-2 text-sm font-semibold no-underline ' +
							(isAllProjectsActive
								? 'bg-violet-50 text-purple-900 dark:bg-purple-950/40 dark:text-purple-100'
								: 'text-slate-900 hover:bg-slate-100 dark:text-zinc-100 dark:hover:bg-zinc-800')
						}
					>
						{dict[lang].allProjects}
					</Link>
				</div>
			)}
		</>
	);
};

export default Nav;
