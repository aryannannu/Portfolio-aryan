import cfg from './config.js';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = cfg.siteUrl || (host ? `https://${host}` : 'http://localhost:4173');
export const meta = (path, title, description) => ({ title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: 'website' } });
