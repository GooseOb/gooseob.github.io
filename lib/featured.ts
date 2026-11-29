import { readFileSync } from 'fs';
import projectIndex from '@/content/index.json';
import type { Lang } from '@/lib/lang';
import { getTypeLabel } from '@/lib/projectTypes';
import { fixApostrophes } from '@/lib/fixApostrophes';
import { ProjectType } from './projects';

const featured = [
	{ type: ProjectType.SITE, name: 'taraskevizatar' },
	{ type: ProjectType.APP, name: 'music_plr' },
	{ type: ProjectType.SITE, name: 'passports' },
	{ type: ProjectType.SITE, name: 'seminar-app' }
] satisfies {
	type: ProjectType;
	name: string;
}[];

export type FeaturedProject = {
	name: string;
	type: string;
	title: string;
	summary: string;
	href: string;
	img: string;
	stack: string;
	typeLabel: string | null;
};

export const getFeaturedProjects = (lang: Lang): FeaturedProject[] =>
	featured.map(({ type, name }) => {
		const meta = (
			projectIndex[type] as Record<
				string,
				{ title?: string; stack?: string; type?: string }
			>
		)[name];
		const markdown = readFileSync(
			`content/${lang}/${type}/${name}.md`,
			'utf-8'
		);
		const summaryLine = markdown
			.split('\n')
			.find((line) => line.startsWith('#### '));
		const summary = fixApostrophes(
			summaryLine ? summaryLine.replace(/^####\s+/, '').trim() : '',
			lang
		);

		return {
			name,
			type,
			title: meta.title ?? name,
			summary,
			href: `/${lang}/${type}/${name}/`,
			img: `/assets/${name}/index.jpg`,
			stack: meta.stack ?? '',
			typeLabel: getTypeLabel(meta.type, lang)
		};
	});
