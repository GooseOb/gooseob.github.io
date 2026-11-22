import badges from '@/content/badges.json';
import { Replacer } from '@/lib/util';

type BadgeKey = keyof typeof badges;

// These only match as standalone, case-sensitive words:
// a generic case-insensitive match would badge every "c" and "make" on the site,
// and "jest" inside the Polish "jestem" ("I am")
const specialBadges: Record<string, BadgeKey> = {
	C: 'c',
	Make: 'make',
	Jest: 'jest'
};

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const generalKeys = Object.keys(badges)
	.filter((key) => !Object.values(specialBadges).includes(key as BadgeKey))
	.sort((a, b) => b.length - a.length)
	.map(escapeRegExp);

const keywordsRegex = new RegExp(
	`(?<!http\\S*| \\S+="[^"]*)(?<!\\w)(?<!\\\\)(${generalKeys.join('|')})(?!\\w)`,
	'gi'
);

const specialRegex = new RegExp(
	`(?<!http\\S*| \\S+="[^"]*)(?<!\\w)(?<!\\\\)(${Object.keys(specialBadges).join('|')})(?!\\w)`,
	'g'
);

const toBadge = ($0: string) =>
	`<img src='https://img.shields.io/badge/${
		badges[$0.toLowerCase() as BadgeKey]
	}' alt='${$0}' class='tech-label'>`;

const toChip = ($0: string) => `<span class='tech-chip'>${$0}</span>`;

const codeSegmentRegex = /(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>)/g;

// A backslash escapes a badge keyword: `\Jest` renders as plain `Jest`.
// Case-insensitive so `\jest`, `\c` and `\make` don't leave a stray backslash
// even though their lowercase forms never become badges on their own.
const unescapeRegex = new RegExp(
	`(?<!http\\S*| \\S+="[^"]*)\\\\(${[
		...generalKeys,
		...Object.keys(specialBadges).map(escapeRegExp)
	]
		.sort((a, b) => b.length - a.length)
		.join('|')})`,
	'gi'
);

const replaceOutsideCodeBlocks = (
	text: string,
	toReplacement: (match: string) => string
) =>
	text
		.replace(keywordsRegex, ($0) => toReplacement($0))
		.replace(specialRegex, ($0) => toReplacement($0))
		.replace(unescapeRegex, '$1');

const replaceKeywords = (
	text: string,
	toReplacement: (match: string) => string
) =>
	text
		.split(codeSegmentRegex)
		.map((part) =>
			part.startsWith('<pre') || part.startsWith('<code')
				? part
				: replaceOutsideCodeBlocks(part, toReplacement)
		)
		.join('');

export const replaceKeywordsByBadges: Replacer = (text) =>
	replaceKeywords(text, toBadge);

export const replaceKeywordsByChips: Replacer = (text) =>
	replaceKeywords(text, toChip);

export const replaceStackKeywordsByBadges: Replacer = (text) =>
	replaceKeywordsByBadges(
		text.replace(/[;,]/g, ' ').replace(/\s*->\s*/g, ' → ')
	);
