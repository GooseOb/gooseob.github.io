import dict from '@/content/dict.json';
import type { Lang } from '@/lib/lang';

type SectionKey = 'sites' | 'apps' | 'packages' | 'userscripts';

const sectionKeys: Record<SectionKey, keyof typeof dict.en> = {
	sites: 'sectionSites',
	apps: 'sectionApps',
	packages: 'sectionPackages',
	userscripts: 'sectionUserscripts'
};

export const getSectionLabel = (type: string, lang: Lang) =>
	dict[lang][sectionKeys[type as SectionKey]] ?? type;
