import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedProjects } from '@/lib/featured';
import type { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type Props = { lang: Lang };

const stackPreview = (stack: string) =>
	stack
		.split(/[,;]/)
		.map((item) => item.trim())
		.filter(Boolean)
		.slice(0, 4)
		.join(', ')
		.replace(/\s*->\s*/g, ' → ');

const FeaturedProjects = ({ lang }: Props) => {
	const projects = getFeaturedProjects(lang);
	const { selectedWork, allProjects, viewProject } = dict[lang];

	return (
		<section aria-labelledby='selected-work' className='mt-16'>
			<div className='flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3 dark:border-zinc-800'>
				<h2
					id='selected-work'
					className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'
				>
					{selectedWork}
				</h2>
				<Link href={`/${lang}/projects/`} className='text-sm font-medium'>
					{allProjects}
				</Link>
			</div>

			<ul className='divide-y divide-slate-200 dark:divide-zinc-800'>
				{projects.map((project) => (
					<li
						key={project.name}
						className='grid gap-5 py-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-center'
					>
						<Link
							href={project.href}
							aria-label={project.title}
							className='group block overflow-hidden rounded-xl border border-slate-200 no-underline shadow-sm transition-colors hover:border-purple-300 dark:border-zinc-800 dark:hover:border-purple-700'
						>
							<Image
								src={project.img}
								alt={project.title}
								width={1920}
								height={1080}
								sizes='(min-width: 1024px) 420px, 100vw'
								className='aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none'
							/>
						</Link>

						<div>
							{project.typeLabel && (
								<p className='text-xs font-medium text-slate-500 dark:text-zinc-400'>
									{project.typeLabel}
								</p>
							)}
							<h3 className='mt-1 text-xl font-semibold tracking-tight text-slate-900 md:text-2xl dark:text-white'>
								<Link
									href={project.href}
									className='text-slate-900 no-underline hover:text-purple-800 dark:text-white dark:hover:text-purple-200'
								>
									{project.title}
								</Link>
							</h3>
							<p className='mt-2 max-w-[60ch] text-slate-600 dark:text-zinc-400'>
								{project.summary}
							</p>
							{project.stack && (
								<p className='mt-3 text-sm text-slate-500 dark:text-zinc-400'>
									{stackPreview(project.stack)}
								</p>
							)}
							<Link
								href={project.href}
								className='mt-3 inline-block text-sm font-medium'
							>
								{viewProject}
							</Link>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
};

export default FeaturedProjects;
