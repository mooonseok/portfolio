import { ProjectReader } from '@/components/templates/project-reader/project-reader';
import { ProjectScopeListView } from '@/components/organisms/project-scope-list-view';
import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { StatusLabel } from '@/components/atoms/status-label';
import { homeProjects } from '@/content/home-projects';
import { site } from '@/content/site';
import { story as apc } from '@/content/stories/apc';
import { story as farmfam } from '@/content/stories/farmfam';
import { story as smart } from '@/content/stories/smart';
import { story as indian } from '@/content/stories/indian';
import { story as emo } from '@/content/stories/emo';
import { groupsFor } from '@/lib/content';
import type { CaseStudyTemplateProps } from '@/dto/case-template.dto';
import { GROUP_ID, SURFACE_LABEL } from '@/constants/case';
import { DIORAMA } from '@/constants/diorama';
import { TAG } from '@/constants/tag';
import { CaseTechnical } from './case-technical';
import { CaseDetailsView } from './case-details-view';
import { caseMetaRows } from './case-meta';
import styles from './case-technical.module.css';

const stories = [apc, farmfam, smart, indian, emo];

export function CaseStudyTemplate({
  project,
  children,
  surfaceLabel = SURFACE_LABEL.SURFACES,
  role,
}: CaseStudyTemplateProps) {
  const homeProject = homeProjects.find(
    (card) => card.detail === `/work/${project.slug}`
  );
  const story = stories.find((item) => item.id === homeProject?.id);
  if (!homeProject || !story) {
    throw new Error(`Missing work story: ${project.slug}`);
  }

  return (
    <ProjectReader project={homeProject} story={story}>
      <CaseTechnical key={project.slug}>
        <Box className='container'>
          <Box
            as={TAG.NAV}
            className={styles.contents}
            aria-label='기술 자료 목차'
          >
            {groupsFor(project).map((group) => (
              <Anchor key={group.id} href={`#${group.id}`}>
                {group.label}
              </Anchor>
            ))}
            <Anchor
              href={'/portfolio#' + DIORAMA.LABEL_ID + '-' + project.slug}
            >
              프로젝트 이력
            </Anchor>
          </Box>
          <Box id={GROUP_ID.OVERVIEW} className={styles.overview}>
            <Box className='mb-5 flex flex-wrap gap-4'>
              {project.status?.map((status) => (
                <StatusLabel
                  key={status.label}
                  kind={status.kind}
                  label={status.label}
                />
              ))}
            </Box>
            <ProjectScopeListView
              layers={project.layers}
              label={`${project.title} ${site.board.label}`}
              experimentLabel={site.board.experiment}
            />
            <CaseDetailsView
              header={{
                title: project.title,
                role: project.case.role,
                links: project.links,
              }}
              meta={caseMetaRows(project, surfaceLabel, role)}
            />
          </Box>
        </Box>
        {children}
      </CaseTechnical>
    </ProjectReader>
  );
}
