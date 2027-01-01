'use client';

import { homeProjects } from '@/content/home-projects';
import { useProjectGallery } from '@/hooks/use-project-gallery';
import { GalleryView } from './gallery-view';
import { ProjectDialogView } from './project-dialog-view';

export function GalleryContainer() {
  const { gallery, leave, trigger, dialog, opened } = useProjectGallery();

  return (
    <>
      <GalleryView
        gallery={gallery}
        leave={leave}
        projects={homeProjects.map((project, index) => ({
          project,
          props: trigger(index),
        }))}
      />
      {opened !== null && (
        <ProjectDialogView dialog={dialog} project={homeProjects[opened]} />
      )}
    </>
  );
}
