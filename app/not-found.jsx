import Shell from '@/components/Shell';

export const metadata = { title: 'Page not found, Aryan Choudhary', description: 'This page does not exist.' };

export default function NotFound() {
  return <Shell path="">
    <section className="top wrap lost"><h1>This thread leads nowhere.</h1><p>The page may have moved, or the address has a typo.</p><div className="btns"><a className="btn" href="/work">See my work</a><a className="btn ghost" href="/">Go home</a></div></section>
  </Shell>;
}
