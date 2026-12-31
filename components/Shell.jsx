import cfg from '@/content/config';
import { pageNames } from '@/content/projects';
import SiteEffects from './effects/SiteEffects';
import { mail, nav, resume, tel } from './links';

const current = (active, href) => active === href ? 'page' : undefined;

function Veil({ path, trade }) {
  return <div id="veil" aria-hidden="true" data-names={JSON.stringify(pageNames)} data-shape={trade?.shapes[0]}>
    {trade && <canvas />}
    <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" pathLength="60" /></svg>
    <b>{pageNames[path] || ''}</b>
    {trade && <span>{trade.label}</span>}
  </div>;
}

function Header({ active }) {
  return <header className="head"><div className="wrap head-in">
    <a className="mark" href="/"><b>Aryan Choudhary</b></a>
    <nav className="nav" aria-label="Main">{nav.map(([href, text]) => <a key={href} href={href} aria-current={current(active, href)}>{text}</a>)}</nav>
    <div className="head-act">
      <button className="icon cord" data-theme-toggle="" type="button" aria-label="Switch theme">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <mask id="mo"><rect width="24" height="24" fill="#fff" stroke="none" /><circle className="bite" cx="17" cy="8" r="6.5" fill="#000" stroke="none" /></mask>
          <circle className="sun" cx="12" cy="12" r="6" mask="url(#mo)" />
          <g className="rays"><path d="M12 1.500v2M12 20.500v2M1.500 12h2M20.500 12h2M4.600 4.600 6 6M18 18l1.400 1.400M4.600 19.400 6 18M18 6l1.400-1.400" /></g>
        </svg><i className="string" aria-hidden="true" />
      </button>
      <a className="btn small" {...resume}>Resume<span className="vh">, download PDF</span></a>
      <button className="icon burger" data-menu-open="" type="button" aria-label="Open menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16" /></svg></button>
    </div>
  </div></header>;
}

/* each link has a shape made of molecules */
function Menu({ active }) {
  const shapes = ['screen', 'flow', 'badge', 'mail'], links = [['/', 'Home', 'home'], ...nav.map((n, i) => [...n, shapes[i]])];
  return <dialog className="menu" id="menu" aria-label="Menu">
    <canvas className="menu-mol" aria-hidden="true" />
    <div className="menu-top"><b>Menu</b><button className="icon" data-close="" type="button" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
    <nav aria-label="Mobile">
      {links.map(([href, text, shape], i) => <a key={href} href={href} data-shape={shape} style={{ '--i': i }} aria-current={current(active, href)}><span>{text}</span></a>)}
      <a {...resume} data-shape="brief" style={{ '--i': links.length }}><span>Resume</span></a>
    </nav>
    <div className="menu-end"><a href={mail}>{cfg.email}</a><a href={tel}>{cfg.phone}</a></div>
  </dialog>;
}

function Footer({ active }) {
  const [work, process, about, contact] = nav, link = ([href, text]) => <a key={href} href={href} data-word={text} aria-current={current(active, href)}>{text}</a>;
  return <footer className="foot" id="foot"><canvas aria-hidden="true" /><div className="wrap">
    <nav className="foot-nav" aria-label="Footer">{[work, process, about].map(link)}<a {...resume} data-word="Resume">Resume</a>{link(contact)}</nav>
    <p className="foot-word"><span>Aryan</span> <span>Choudhary</span></p>
    <div className="foot-row">
      <button type="button" className="foot-copy" data-copy={cfg.email}><span>{cfg.email}</span><em aria-live="polite">Copy</em></button>
      <a href={tel}>{cfg.phone}</a>
      {cfg.linkedin && <a href={cfg.linkedin} target="_blank" rel="noopener">LinkedIn</a>}
      <span data-clock="">Chandigarh, India</span><span>&copy; 2026 Aryan Choudhary</span>
    </div>
  </div></footer>;
}

/* Everything around a page. path: its address; active: the menu entry to mark; effects: a page's own set of scripts */
export default function Shell({ path, active = path, trade, after, effects = <SiteEffects />, children }) {
  return <>
    <Veil path={path} trade={trade} />
    <a className="skip" href="#main">Skip to content</a>
    <Header active={active} />
    <Menu active={active} />
    <main id="main">{children}</main>
    <Footer active={active} />
    {after}
    <button className="to-top" type="button" data-top="" aria-label="Back to top"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" /><circle className="done" cx="28" cy="28" r="26" pathLength="1" /><path d="M28 37V19M20 27l8-8 8 8" /></svg></button>
    {effects}
  </>;
}
