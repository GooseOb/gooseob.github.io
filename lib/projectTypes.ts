import dict from '@/content/dict.json';
import type { Lang } from '@/lib/lang';

const typeKeys = {
	pet: 'projectTypePet',
	training: 'projectTypeTraining',
	university: 'projectTypeUniversity'
} as const;

export const getTypeLabel = (type: string | undefined, lang: Lang) => {
	if (!type || !(type in typeKeys)) return null;
	return dict[lang][typeKeys[type as keyof typeof typeKeys]];
};
