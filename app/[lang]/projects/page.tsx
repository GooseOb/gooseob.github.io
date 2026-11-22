import Link from 'next/link';
import { getProjectSections } from '@/lib/projectNames';
import { getSectionLabel } from '@/lib/sectionLabels';
import type { AppParams } from '@/app/[lang]/layout';
import dict from '@/content/dict.json';

type Props = { params: AppParams };

const ProjectsPage = ({ params }: Props) => {
	const sections = getProjectSections();

	return (
		<div>
			<h1 className='text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl dark:text-white'>
				{dict[params.lang].allProjects}
			</h1>

			<div className='mt-10 space-y-10'>
				{sections.map(({ type, list }) => (
					<section key={type}>
						<h2 className='text-xs font-semibold text-slate-500 dark:text-zinc-400'>
							{getSectionLabel(type, params.lang)}
						</h2>
						<ul className='mt-3 divide-y divide-slate-200 border-t border-slate-200 dark:divide-zinc-800 dark:border-zinc-800'>
							{list.map((project) => (
								<li key={project.name}>
									<Link
										href={`/${params.lang}/${type}/${project.name}/`}
										className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-slate-900 no-underline transition-colors hover:text-purple-800 dark:text-zinc-100 dark:hover:text-purple-200'
									>
										<span className='font-medium'>{project.title}</span>
										<span className='font-mono text-xs text-slate-500 dark:text-zinc-400'>
											{project.name}
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</div>
	);
};

export default ProjectsPage;
