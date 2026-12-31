import psquare from './psquare.js';
import platforms from './platforms.js';
import { trades } from './trades.js';

export { psquare, platforms, trades };
export const projects = [...psquare, ...platforms];

/* short names: on the lift, and while one page changes to another */
export const shortNames = { 'sline-sales': 'Sline Sales', 'sline-services': 'Sline Services', arcgrow: 'ArcGrow', 'psquare-website': 'Psquare', 'sline-tech': 'Sline Tech', 'enterprise-hr': 'HR management', procurement: 'Procurement', 'real-estate': 'Real estate', 'workflow-automation': 'Workflow automation', 'construction-erp': 'Construction ERP' };
export const pageNames = { '/': 'Home', '/work': 'Work', '/approach': 'My process', '/about': 'About', '/contact': 'Contact', ...Object.fromEntries(Object.entries(shortNames).map(([slug, name]) => [`/work/${slug}`, name])) };

/* every different screen of a project, the main one first */
export const screens = c => [...new Map([c.hero, ...c.sections.flatMap(x => x.shots || [])].map(s => [s[0], s])).values()];
/* the up to four screens shown on a card, starting with the cover */
export const deck = c => { const all = screens(c), first = all.find(s => s[0] === c.cover[0]) || c.hero; return [first, ...all.filter(s => s !== first)].slice(0, 4); };
/* short label for a screen: the part of its caption before a colon or comma */
const brief = t => { const s = t.split(/[:,]/)[0].replace(/^(The|A) /, ''); return s[0].toUpperCase() + s.slice(1); };
export const label = (c, i) => c.stops?.[i] || brief(deck(c)[i][1]);
