import { site } from '../config';

export const SITE_OG_PATH = '/social/site-og.png';
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const STORY_WIDTH = 1080;
export const STORY_HEIGHT = 1920;

export function articleOgPath(slug: string): string {
  return `/social/${slug}-og.png`;
}

export function articleStoryPath(slug: string): string {
  return `/social/${slug}-story.png`;
}

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return new URL(pathOrUrl, site.url).href;
}
