import { ReactNode } from 'react';
import { AppParams } from '@/app/[lang]/layout';
import AppShell from './AppShell';
import { Lang } from '@/lib/lang';
import { getProjectSections } from '@/lib/projectNames';

type Props = {
	children: ReactNode;
	params: AppParams;
};

const AppBody = ({ children, params: { lang } }: Props) => {
	const homeHref: `/${Lang}/` = `/${lang}/`;
	const sections = getProjectSections();

	return (
		<body className='grid min-h-screen grid-cols-1 grid-rows-[auto_1fr_auto] bg-neutral-light text-slate-900 antialiased lg:grid-cols-[240px_1fr] dark:bg-neutral-dark dark:text-zinc-100'>
			<AppShell lang={lang} homeHref={homeHref} sections={sections}>
				{children}
			</AppShell>
		</body>
	);
};

export default AppBody;
