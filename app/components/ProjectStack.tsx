import React from 'react';
import { replaceStackKeywordsByBadges } from '@/lib/replaceKeywordsByBadges';

type Props = { children: string; label: string };

const ProjectStack = ({ children, label }: Props) => {
	return (
		<section
			aria-label={label}
			className='mt-10 border-t border-slate-200 pt-5 dark:border-zinc-800'
		>
			<h2 className='text-sm font-semibold text-slate-900 dark:text-zinc-100'>
				{label}
			</h2>
			<div
				className='project-stack mt-3'
				dangerouslySetInnerHTML={{
					__html: replaceStackKeywordsByBadges(children)
				}}
			/>
		</section>
	);
};

export default ProjectStack;
