import { siteUrl } from '@/content/meta';
import { pageNames } from '@/content/projects';

export default function sitemap() { return Object.keys(pageNames).map(path => ({ url: siteUrl + (path === '/' ? '' : path) })); }
