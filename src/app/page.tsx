import type { Metadata, Viewport } from 'next';
import { site } from '@/content/site';
import { pageMetadata, siteSettings } from '@/lib/site-metadata';
import { HomeContainer } from '@/sections/home/home-container';

export const viewport: Viewport = { themeColor: '#0c0c0c' };

export const metadata: Metadata = pageMetadata(
  siteSettings(process.env.SITE_URL, process.env.SITE_INDEXABLE),
  {
    title: `${site.name} — ${site.role}`,
    description: site.headline,
    path: '/',
    siteName: site.name,
  }
);

export default function HomePage() {
  return <HomeContainer />;
}
