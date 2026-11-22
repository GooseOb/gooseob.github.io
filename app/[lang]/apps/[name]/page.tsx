import { ProjectPage } from '@/lib/projectPage';
import { ProjectType, useApp } from '@/lib/projects';
import Content from '@/app/components/Content';
import ProjectStack from '@/app/components/ProjectStack';
import ProjectHero from '@/app/components/ProjectHero';
import ProjectPager from '@/app/components/ProjectPager';
import StoreLinks from '@/app/components/StoreLinks';
import { getTypeLabel } from '@/lib/projectTypes';
import dict from '@/content/dict.json';
export { generateStaticAppParams as generateStaticParams } from '@/lib/projectPage';

const AppPage: ProjectPage = ({ params }) => {
	const { meta, content } = useApp(params.name, params.lang);
	return (
		<div>
			<ProjectHero
				typeLabel={getTypeLabel(meta.type, params.lang)}
				title={meta.title ?? meta.name}
				slug={meta.name}
				section='apps'
				repo={meta.repo}
				img={meta.img}
				actions={
					meta.urls && <StoreLinks urls={meta.urls} lang={params.lang} />
				}
			/>
			<Content lang={params.lang}>{content}</Content>
			{meta.stack && (
				<ProjectStack label={dict[params.lang].stack}>
					{meta.stack}
				</ProjectStack>
			)}
			<ProjectPager
				lang={params.lang}
				type={ProjectType.APP}
				name={meta.name}
			/>
		</div>
	);
};

export default AppPage;
