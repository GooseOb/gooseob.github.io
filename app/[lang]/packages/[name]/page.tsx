import { ProjectPage } from '@/lib/projectPage';
import { ProjectType, usePackage } from '@/lib/projects';
import Content from '@/app/components/Content';
import ProjectStack from '@/app/components/ProjectStack';
import ProjectHero from '@/app/components/ProjectHero';
import ProjectPager from '@/app/components/ProjectPager';
import StoreLinks from '@/app/components/StoreLinks';
import { getTypeLabel } from '@/lib/projectTypes';
import dict from '@/content/dict.json';
export { generateStaticPackageParams as generateStaticParams } from '@/lib/projectPage';

const PackagePage: ProjectPage = ({ params }) => {
	const { meta, content } = usePackage(params.name, params.lang);
	return (
		<div>
			<ProjectHero
				typeLabel={getTypeLabel(meta.type, params.lang)}
				title={meta.title ?? meta.name}
				slug={meta.name}
				section='packages'
				repo={meta.repo}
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
				type={ProjectType.PACKAGE}
				name={meta.name}
			/>
		</div>
	);
};

export default PackagePage;
