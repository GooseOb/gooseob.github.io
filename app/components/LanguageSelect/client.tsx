'use client';
import { ChangeEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Lang } from '@/lib/lang';
import dict from '@/content/dict.json';

type Props = {
	value: Lang;
	options: JSX.Element[];
};

const LanguageSelectClient = ({ value, options }: Props) => {
	const router = useRouter();
	const pathname = usePathname();

	const onChange = (e: ChangeEvent<HTMLSelectElement>) => {
		const langPath = `/${e.target.value}/`;
		const newPath = pathname?.replace(/^\/..\/|^\/$/, langPath) || langPath;
		router.replace(newPath);
	};

	return (
		<select
			value={value}
			onChange={onChange}
			aria-label={dict[value].language}
			className='h-11 max-w-[9.5rem] rounded-lg border border-slate-300 bg-white px-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 [&>option]:bg-white [&>option]:text-slate-900 dark:[&>option]:bg-zinc-900 dark:[&>option]:text-zinc-100'
		>
			{options}
		</select>
	);
};

export default LanguageSelectClient;
