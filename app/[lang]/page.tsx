import { NextPage } from 'next';
import { AppParams } from '@/app/[lang]/layout';
import { useHome, useTools } from '@/lib/projects';
import Content from '@/app/components/Content';
import ContactLinks from '@/app/components/ContactLinks';
import FeaturedProjects from '@/app/components/FeaturedProjects';
import dict from '@/content/dict.json';

type Props = {
	params: AppParams;
};

const Home: NextPage<Props> = ({ params }) => {
	const { content } = useHome(params.lang);
	const tools = useTools(params.lang);

	return (
		<>
			<Content markdownStyleClassName='home-intro' lang={params.lang}>
				{content}
			</Content>
			<ContactLinks />
			<FeaturedProjects lang={params.lang} />

			<section aria-labelledby='tools-heading'>
				<h2 id='tools-heading' className='sr-only'>
					{dict[params.lang].toolsIUse}
				</h2>
				<details className='group mt-16 border-t border-slate-200 pt-6 dark:border-zinc-800'>
					<summary className='flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-lg font-semibold text-slate-900 transition-colors select-none hover:text-purple-800 [&::-webkit-details-marker]:hidden dark:text-zinc-100 dark:hover:text-purple-200'>
						<span>{dict[params.lang].toolsIUse}</span>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
							strokeLinejoin='round'
							className='h-5 w-5 shrink-0 transition-transform group-open:rotate-180'
							aria-hidden='true'
						>
							<polyline points='6 9 12 15 18 9' />
						</svg>
					</summary>
					<Content markdownStyleClassName='home-tools' lang={params.lang}>
						{tools.content}
					</Content>
				</details>
			</section>
		</>
	);
};

export default Home;
