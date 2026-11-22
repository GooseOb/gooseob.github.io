import { ReactNode } from 'react';
import Image from 'next/image';
import GithubIcon from '@/app/components/GithubIcon';

type Props = {
	typeLabel?: string | null;
	title: string;
	slug: string;
	section: string;
	repo: string;
	url?: string;
	urlLabel?: string;
	actions?: ReactNode;
	img?: string;
	imgLinkHref?: string;
};

const ProjectHero = ({
	typeLabel,
	title,
	slug,
	section,
	repo,
	url,
	urlLabel = 'Visit site',
	actions,
	img,
	imgLinkHref
}: Props) => {
	const heroImage = img ? (
		<Image
			src={img}
			alt={title}
			width={1920}
			height={1080}
			sizes='(min-width: 1024px) 896px, 100vw'
			priority
			className='aspect-[16/10] w-full object-cover object-top'
		/>
	) : null;

	return (
		<header className='mb-8'>
			{typeLabel && (
				<p className='text-sm font-medium text-slate-500 dark:text-zinc-400'>
					{typeLabel}
				</p>
			)}
			<h1 className='mt-1 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl dark:text-white'>
				{title}
			</h1>
			<p className='mt-1 font-mono text-xs text-slate-500 dark:text-zinc-400'>
				{section}/{slug}
			</p>

			<div className='mt-4 flex flex-wrap items-center gap-2'>
				{url && !imgLinkHref && (
					<a href={url} className='btn btn-primary'>
						{urlLabel}
					</a>
				)}
				<GithubIcon repo={repo} />
				{actions}
			</div>

			{heroImage &&
				(imgLinkHref ? (
					<a
						href={imgLinkHref}
						aria-label={`${urlLabel}: ${title}`}
						className='group relative mt-8 block overflow-hidden rounded-xl border border-slate-300 no-underline shadow-sm transition hover:border-purple-600 hover:ring-2 hover:ring-purple-600 hover:shadow-md focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:outline-none dark:border-zinc-700 dark:hover:border-purple-400 dark:hover:ring-purple-400 dark:focus-visible:ring-purple-400'
					>
						{heroImage}
						<span className='pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors group-hover:bg-purple-600 group-focus-visible:bg-purple-600'>
							{urlLabel}
							<svg
								aria-hidden='true'
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
								className='h-3.5 w-3.5'
							>
								<path d='M7 17 17 7' />
								<path d='M7 7h10v10' />
							</svg>
						</span>
					</a>
				) : (
					<figure className='mt-8 overflow-hidden rounded-xl border border-slate-200 shadow-sm dark:border-zinc-800'>
						{heroImage}
					</figure>
				))}
		</header>
	);
};

export default ProjectHero;
