import cfg from '@/content/config';

export const mail = `mailto:${cfg.email}`;
export const tel = `tel:${cfg.phone.replace(/\s/g, '')}`;
/* every resume link downloads this file */
export const resume = { href: cfg.resumePdf, download: 'Aryan-Choudhary-resume.pdf' };
export const nav = [['/work', 'Work'], ['/approach', 'My process'], ['/about', 'About'], ['/contact', 'Contact']];
