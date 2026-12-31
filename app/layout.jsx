import { siteUrl } from '@/content/meta';
import './globals.css';

export const metadata = { metadataBase: new URL(siteUrl) };
export const viewport = { themeColor: '#0a0a0b' };

/* runs before the first paint: the saved theme, and the veil when coming from another page of the site */
const first = `(function(){var r=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}r.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');try{if(sessionStorage.getItem('nav')){sessionStorage.removeItem('nav');r.classList.add('entering');window.__veil=setTimeout(function(){r.classList.remove('entering')},4000)}}catch(e){}})()`;

export default function RootLayout({ children }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: first }} />
      <link rel="preload" href="/assets/fonts/clash-display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    </head>
    <body>{children}</body>
  </html>;
}
