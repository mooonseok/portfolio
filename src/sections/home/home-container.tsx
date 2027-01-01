import { Anchor } from '@/components/atoms/anchor';
import { Box } from '@/components/atoms/box';
import { DownIcon } from '@/components/atoms/home-icons';
import { TAG } from '@/constants/tag';
import { site } from '@/content/site';
import { IntroContainer } from './intro-container';
import { GalleryContainer } from './gallery-container';
import { ContactView } from './contact-view';
import { HomePager } from './home-pager';
import styles from './home.module.css';

export function HomeContainer() {
  return (
    <HomePager github={site.contact.github}>
      <Box
        as={TAG.SECTION}
        id='home'
        tabIndex={-1}
        aria-label='소개'
        className={styles.intro}
      >
        <IntroContainer />
        <Anchor href='#projects' className={styles.down} aria-label='프로젝트'>
          <DownIcon />
        </Anchor>
      </Box>
      <Box as={TAG.SECTION} id='projects' aria-label='프로젝트' tabIndex={-1}>
        <GalleryContainer />
      </Box>
      <ContactView {...site.contact} />
    </HomePager>
  );
}
