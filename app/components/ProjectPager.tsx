import Link from 'next/link';
import { getProjectSections } from '@/lib/projectNames';
import type { Lang } from '@/lib/lang';
import type { ProjectType } from '@/lib/projects';
import dict from '@/content/dict.json';

type Props = {
	lang: Lang;
	type: ProjectType;
	name: string;
};

const linkClassName =
	'rounded-lg border border-slate-200 p-4 no-underline transition-colors hover:border-purple-300 hover:bg-white dark:border-zinc-800 dark:hover:border-purple-700 dark:hover:bg-zinc-900';

const ProjectPager = ({ lang, type, name }: Props) => {
	const section = getProjectSections().find((item) => item.type === type);
	if (!section) return null;

	const index = section.list.findIndex((project) => project.name === name);
	const previous = index > 0 ? section.list[index - 1] : null;
	const next =
		index >= 0 && index < section.list.length - 1
			? section.list[index + 1]
			: null;

	if (!previous && !next) return null;

	return (
		<nav
			aria-label={dict[lang].projectNavigation}
			className='mt-12 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-zinc-800'
		>
			{previous ? (
				<Link
					href={`/${lang}/${type}/${previous.name}/`}
					className={linkClassName}
				>
					<span className='block text-xs font-medium text-slate-500 dark:text-zinc-400'>
						{dict[lang].previousProject}
					</span>
					<span className='mt-1 block text-sm font-semibold text-slate-900 dark:text-zinc-100'>
						{previous.title}
					</span>
				</Link>
			) : (
				<span />
			)}
			{next && (
				<Link
					href={`/${lang}/${type}/${next.name}/`}
					className={linkClassName + ' sm:text-right'}
				>
					<span className='block text-xs font-medium text-slate-500 dark:text-zinc-400'>
						{dict[lang].nextProject}
					</span>
					<span className='mt-1 block text-sm font-semibold text-slate-900 dark:text-zinc-100'>
						{next.title}
					</span>
				</Link>
			)}
		</nav>
	);
};

export default ProjectPager;
