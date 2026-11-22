import { ProjectType } from '@/lib/projects';
import projectIndex from '../content/index.json';

const getProjectsByType = (type: ProjectType) =>
	Object.keys(projectIndex[type]);

export type ProjectNavItem = {
	name: string;
	title: string;
};

export type ProjectNamesGetter = () => string[];

export const getSites: ProjectNamesGetter = () =>
	getProjectsByType(ProjectType.SITE);
export const getUserscripts: ProjectNamesGetter = () =>
	getProjectsByType(ProjectType.USERSCRIPT);
export const getApps: ProjectNamesGetter = () =>
	getProjectsByType(ProjectType.APP);
export const getPackages: ProjectNamesGetter = () =>
	getProjectsByType(ProjectType.PACKAGE);

export type ProjectsData = {
	type: ProjectType;
	list: ProjectNavItem[];
};

export const getProjectSections = (): ProjectsData[] => {
	const projectTypes = Object.keys(projectIndex).filter(
		(key) => key !== 'index'
	) as ProjectType[];
	const result: ProjectsData[] = [];
	for (const type of projectTypes) {
		const section = projectIndex[type] as Record<string, { title?: string }>;
		result.push({
			type,
			list: getProjectsByType(type).map((name) => ({
				name,
				title: section[name]?.title ?? name
			}))
		});
	}
	return result;
};
