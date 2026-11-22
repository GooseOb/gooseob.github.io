import Image from 'next/image';
import type { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type StoreIcon = {
	re: RegExp;
	src: string;
	darkSrc?: string;
};

const storeIcons: StoreIcon[] = [
	{ re: /npmjs\.com$/, src: '/assets/npm.svg' },
	{
		re: /crates\.io$/,
		src: '/assets/rust.svg',
		darkSrc: '/assets/rust-white.svg'
	},
	{ re: /greasyfork\.org$/, src: '/assets/greasyfork.png' },
	{
		re: /github\.com$/,
		src: '/assets/github-mark.svg',
		darkSrc: '/assets/github-mark-white.svg'
	},
	{ re: /gooseob\.github\.io$/, src: '/icon.svg' }
];

const labelFor = (href: string, lang: Lang) => {
	const url = new URL(href);
	const segments = url.pathname.split('/').filter(Boolean);
	const last = segments[segments.length - 1];

	if (url.hostname.endsWith('npmjs.com')) {
		return last ? `${last} ${dict[lang].onNpm}` : 'npm';
	}
	if (url.hostname.endsWith('crates.io')) {
		return last ? `${last} ${dict[lang].onCrates}` : 'crates.io';
	}
	if (url.hostname.endsWith('github.com')) {
		return url.pathname.includes('/releases') ? dict[lang].releases : 'GitHub';
	}
	if (url.hostname.endsWith('greasyfork.org')) {
		return 'Greasy Fork';
	}
	if (url.hostname.endsWith('gooseob.github.io')) {
		return dict[lang].liveSite;
	}
	return url.hostname.replace(/^www\./, '');
};

type Props = { urls: string[]; lang: Lang };

const StoreLinks = ({ urls, lang }: Props) => (
	<span className='contents'>
		{urls.map((href) => {
			const icon = storeIcons.find(({ re }) => re.test(new URL(href).hostname));
			return (
				<a key={href} href={href} className='btn btn-secondary'>
					{icon &&
						(icon.darkSrc ? (
							<>
								<Image
									src={icon.darkSrc}
									alt=''
									width={16}
									height={16}
									className='hidden h-4 w-4 dark:block'
								/>
								<Image
									src={icon.src}
									alt=''
									width={16}
									height={16}
									className='h-4 w-4 dark:hidden'
								/>
							</>
						) : (
							<Image
								src={icon.src}
								alt=''
								width={16}
								height={16}
								className='h-4 w-4'
							/>
						))}
					<span>{labelFor(href, lang)}</span>
				</a>
			);
		})}
	</span>
);

export default StoreLinks;
