import cfg from '@/content/config';
import { phases } from '@/content/process';
import { Arrow } from './icons';
import { mail, resume, tel } from './links';

export const Head = ({ title, children, className = '' }) => <div className={`sec-head${className && ' ' + className}`}><h2>{title}</h2>{children && <p>{children}</p>}</div>;

export const ContactCta = ({ id }) => <section id={id} className="cta" data-mol-zone="" data-rest=""><canvas data-mol="ask,mail" aria-hidden="true" /><div className="wrap">
  <h2>Got a workflow<br /><em>to untangle?</em></h2>
  <div className="cta-row"><p>I am open to product design roles, freelance work and collaborations, in India, the UAE, Europe, the USA or remotely.</p>
    <div className="cta-mail"><a className="mailto" data-shape="mail" href={mail}>{cfg.email}</a><a className="cta-tel" href={tel}>{cfg.phone}</a><a className="btn" data-shape="mail" href="/contact">Contact me</a></div>
    <a className="orb" {...resume}><span>View<br />resume</span></a>
  </div></div></section>;

export const Experience = () => <article className="job"><div className="job-top"><h3>Psquare Company</h3><p>Jan 2024 to present</p></div><p className="lead">Product designer &amp; UX team lead</p>
  <ul><li><b>Design</b><span>SaaS and enterprise products, from UX architecture to interface and prototype.</span></li><li><b>Coordinate</b><span>10+ team members, with short briefs and regular reviews.</span></li><li><b>Guide</b><span>Developers on design direction, behaviour and implementation.</span></li></ul></article>;

export const Education = () => <ul className="edu">
  <li className="f-blue"><strong>2024</strong><div><h3>Master's in UX/UI design</h3><p>Chitkara University</p></div></li>
  <li className="f-green"><strong>2022</strong><div><h3>Bachelor of computer applications</h3><p>Panjab University</p></div></li></ul>;

export const Places = () => <dl className="places"><div><dt>Based in</dt><dd>Chandigarh</dd></div><div><dt>From</dt><dd>Kangra, Himachal Pradesh</dd></div></dl>;

/* black and white at rest; the colour copy opens in a circle from the cursor */
export function Photo({ eager }) {
  const img = { src: '/assets/aryan-choudhary-1000.webp', srcSet: [400, 700, 1000].map(w => `/assets/aryan-choudhary-${w}.webp ${w}w`).join(', '), sizes: '(max-width: 800px) 100vw, 42vw', width: 1000, height: 1200, loading: eager ? undefined : 'lazy', decoding: 'async' };
  return <div className="photo"><img {...img} alt="Aryan Choudhary smiling at a desk behind a laptop, in a denim jacket" /><img {...img} className="in-colour" alt="" aria-hidden="true" /></div>;
}

/* the design process: a double diamond made of molecules (effects/process.js) */
export const DesignProcess = ({ id, aiHref }) => <section id={id} className="sec tone"><div className="wrap">
  <Head title="How I design">Open up, narrow down, then do it once more. Move across the shape, or pick a step.</Head>
  <div className="proc"><div className="proc-map"><canvas aria-hidden="true" /><span style={{ left: '40%' }}>One clear problem</span><span style={{ left: '80%' }}>One clear answer</span></div>
    <div className="proc-tabs" role="group" aria-label="Steps of my design process">{phases.map(([name, ...say], i) => <button key={name} type="button" aria-pressed={i === 0} data-say={JSON.stringify(say)}>{name}</button>)}</div>
    <div className="proc-say" aria-live="polite"><p className="proc-q" data-k="">{phases[0][1]}</p><div><h3>What I do</h3><p data-k="">{phases[0][2]}</p></div><div><h3>What comes out</h3><p data-k="">{phases[0][3]}</p></div></div></div>
  <a className="link" href={aiHref}>See where AI fits in <Arrow /></a></div></section>;
