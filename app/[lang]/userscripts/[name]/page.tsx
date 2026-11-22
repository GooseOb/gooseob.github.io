import { ProjectPage } from '@/lib/projectPage';
import { ProjectType, useUserscript } from '@/lib/projects';
import Content from '@/app/components/Content';
import ProjectStack from '@/app/components/ProjectStack';
import ProjectHero from '@/app/components/ProjectHero';
import ProjectPager from '@/app/components/ProjectPager';
import dict from '@/content/dict.json';
export { generateStaticUserscriptParams as generateStaticParams } from '@/lib/projectPage';

const UserscriptPage: ProjectPage = ({ params }) => {
	const { meta, content } = useUserscript(params.name, params.lang);
	return (
		<div>
			<ProjectHero
				title={meta.title ?? meta.name}
				slug={meta.name}
				section='userscripts'
				repo={meta.repo}
				url={meta.url}
				urlLabel='Greasy Fork'
			/>
			<Content lang={params.lang}>{content}</Content>
			{meta.stack && (
				<ProjectStack label={dict[params.lang].stack}>
					{meta.stack}
				</ProjectStack>
			)}
			<ProjectPager
				lang={params.lang}
				type={ProjectType.USERSCRIPT}
				name={meta.name}
			/>
		</div>
	);
};

export default UserscriptPage;
