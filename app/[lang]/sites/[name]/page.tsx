import { ProjectPage } from '@/lib/projectPage';
import { ProjectType, useSite } from '@/lib/projects';
import Content from '@/app/components/Content';
import ProjectStack from '@/app/components/ProjectStack';
import ProjectHero from '@/app/components/ProjectHero';
import ProjectPager from '@/app/components/ProjectPager';
import { getTypeLabel } from '@/lib/projectTypes';
import dict from '@/content/dict.json';
export { generateStaticSiteParams as generateStaticParams } from '@/lib/projectPage';

const SitePage: ProjectPage = ({ params }) => {
	const { meta, content } = useSite(params.name, params.lang);

	return (
		<div>
			<ProjectHero
				typeLabel={getTypeLabel(meta.type, params.lang)}
				title={meta.title ?? meta.name}
				slug={meta.name}
				section='sites'
				repo={meta.repo}
				url={meta.url}
				urlLabel={dict[params.lang].visitSite}
				img={meta.img}
				imgLinkHref={meta.url}
			/>
			<Content lang={params.lang}>{content}</Content>
			<ProjectStack label={dict[params.lang].stack}>{meta.stack}</ProjectStack>
			<ProjectPager
				lang={params.lang}
				type={ProjectType.SITE}
				name={meta.name}
			/>
		</div>
	);
};

export default SitePage;
