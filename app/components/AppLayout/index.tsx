import { ReactNode } from 'react';
import { IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google';
import AppHead from './AppHead';
import AppBody from './AppBody';
import { AppParams } from '@/app/[lang]/layout';

const sans = IBM_Plex_Sans({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-sans',
	display: 'swap'
});

const serif = IBM_Plex_Serif({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600'],
	variable: '--font-serif',
	display: 'swap'
});

type Props = {
	params: AppParams;
	children: ReactNode;
};

const AppLayout = ({ params, children }: Props) => {
	return (
		<html lang={params.lang} className={`${sans.variable} ${serif.variable}`}>
			<AppHead />
			<AppBody params={params}>{children}</AppBody>
		</html>
	);
};

export default AppLayout;
