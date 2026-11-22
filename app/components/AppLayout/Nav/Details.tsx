'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ProjectNavItem } from '@/lib/projectNames';

type Props = { summary: string; path: string; list: ProjectNavItem[] };

const baseItemClassName =
	'group flex items-start gap-2 rounded-md px-3 py-2 text-sm no-underline transition-colors';

const Details = ({ summary, path, list }: Props) => {
	const pathname = usePathname();
	const isSectionActive = pathname?.startsWith(path) ?? false;
	const [open, setOpen] = useState(true);

	return (
		<details
			open={open}
			onToggle={(e) => setOpen(e.currentTarget.open)}
			className='group'
		>
			<summary
				className={`flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2 text-xs font-semibold transition-colors select-none hover:bg-slate-100 hover:text-slate-900 [&::-webkit-details-marker]:hidden dark:hover:bg-zinc-800 dark:hover:text-white ${
					isSectionActive
						? 'text-slate-900 dark:text-zinc-100'
						: 'text-slate-500 dark:text-zinc-400'
				}`}
			>
				<span>{summary}</span>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					strokeLinecap='round'
					strokeLinejoin='round'
					className='h-4 w-4 transition-transform group-open:rotate-90'
					aria-hidden='true'
				>
					<polyline points='9 18 15 12 9 6' />
				</svg>
			</summary>
			<ul className='mt-1 space-y-0.5 pb-1'>
				{list.map(({ name, title }) => {
					const href = path + name + '/';
					const isActive = pathname === href || pathname === href.slice(0, -1);
					return (
						<li key={name}>
							<Link
								href={href}
								title={name}
								aria-current={isActive ? 'page' : undefined}
								className={
									baseItemClassName +
									(isActive
										? ' bg-violet-50 font-medium text-purple-900 dark:bg-purple-950/40 dark:text-purple-100'
										: ' text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white')
								}
							>
								<span
									aria-hidden='true'
									className={
										'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ' +
										(isActive
											? 'bg-purple-600 dark:bg-purple-400'
											: 'bg-slate-300 group-hover:bg-slate-400 dark:bg-zinc-600 dark:group-hover:bg-zinc-500')
									}
								/>
								<span className='min-w-0 break-words'>{title}</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</details>
	);
};

export default Details;
