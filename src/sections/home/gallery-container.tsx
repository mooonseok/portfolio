'use client';

import { homeProjects } from '@/content/home-projects';
import { useProjectGallery } from '@/hooks/use-project-gallery';
import { GalleryView } from './gallery-view';
import { StoryDialog } from './story-dialog';

export function GalleryContainer() {
  const { gallery, leave, trigger, navigation } = useProjectGallery();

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
      {navigation.opened !== null && (
        <StoryDialog
          {...navigation}
          project={homeProjects[navigation.opened]}
        />
      )}
    </>
  );
}
