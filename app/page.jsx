import HomeEffects from '@/components/effects/HomeEffects';
import Craft from '@/components/home/Craft';
import Lift from '@/components/home/Lift';
import MoreProjects from '@/components/home/MoreProjects';
import { ContactCta, DesignProcess, Education, Experience, Head, Photo, Places } from '@/components/shared';
import Shell from '@/components/Shell';
import { facts } from '@/content/home';
import { meta } from '@/content/meta';
import { projects } from '@/content/projects';

export const metadata = meta('/', 'Aryan Choudhary, Product designer & UX team lead', 'Product designer and UX team lead turning complex SaaS and enterprise workflows into clear products.');

/* the counter plays once per visit; decided here, before anything below is painted */
const splash = `(function(){try{if(!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var c=document.documentElement.classList;c.remove('entering');c.add('splashing');window.__splash=setTimeout(function(){c.remove('splashing')},5000)}}catch(e){}})()`;

export default function Home() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: splash }} />
    <Shell path="/" effects={<HomeEffects />}>
      <div id="splash"><canvas aria-hidden="true" /><progress className="vh" max="100" value="0" aria-label="Loading" /><output aria-hidden="true">0</output><button type="button">Skip</button></div>

      <section id="s-start" className="hero"><div className="hero-pin">
        <canvas aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="says"><h1 className="say on">Complex <br />workflows, <br />made clear.</h1><p className="say">First, I find <br />how it all <br />connects.</p><p className="say">Then I make <br />it simple <br />to use.</p></div>
          <div className="hero-side"><div className="btns"><a className="btn" data-turn="look" href="/work">View selected work</a><a className="btn ghost" data-turn="mail" href="/contact">Contact me</a></div></div>
        </div><div className="hero-bar" aria-hidden="true"><i /></div>
      </div></section>

      <section id="s-journey" className="jr" data-journey="" aria-label="The journey starts here"><div className="jr-pin"><canvas aria-hidden="true" />
        <div className="jr-start wrap"><h2>Let's start <br />the journey</h2><p>A little about me on the way, then the work.</p><button type="button" className="btn jr-go">Take me through</button></div>
        <dl className="wrap">{facts.map(([fact, detail]) => <div key={fact} className="jr-stop"><dt>{fact}</dt><dd>{detail}</dd></div>)}</dl>
        <div className="jr-land f-blue"><div className="wrap"><h2>Selected work</h2><p>Three of my best, out of ten products I have worked on. Take the lift: every floor is a project.</p></div></div>
      </div></section>
      <Lift id="s-work" projects={projects.slice(0, 3)} />
      <MoreProjects id="s-more" projects={projects.slice(3)} total={projects.length} />

      <Craft id="s-craft" />
      <DesignProcess id="s-process" aiHref="/approach" />

      <section id="s-about" className="sec wrap"><Head title="About me" className="about-head">The person behind the workflows, and how I got here.</Head>
        <div className="about-pre"><Photo /><div className="about-say"><div><h3>Curious first,<br />then precise.</h3><p className="lead glow">I came to design from computer applications, so I like knowing how a thing works before deciding how it looks. Most of my work starts with a question nobody has written down yet.</p></div><div className="about-end"><Places /><a className="btn" href="/about">More about me</a></div></div></div>
      </section>

      <section id="s-experience" className="sec wrap"><Head title="Experience">My first company, and where I grew from designing screens to leading how they get made.</Head><Experience /></section>
      <section id="s-education" className="sec wrap"><Head title="Education">First how software works, then how people use it.</Head><Education /></section>
      <ContactCta id="s-contact" />
    </Shell>
  </>;
}
