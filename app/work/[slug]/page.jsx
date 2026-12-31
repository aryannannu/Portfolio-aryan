import { notFound } from 'next/navigation';
import { Arrow, Plus, Rider, TradeIcon } from '@/components/icons';
import ProjectImage, { srcSet } from '@/components/ProjectImage';
import Shell from '@/components/Shell';
import { meta } from '@/content/meta';
import { projects, screens, trades } from '@/content/projects';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(c => ({ slug: c.slug }));
const find = async params => { const { slug } = await params; return projects.find(c => c.slug === slug); };

export async function generateMetadata({ params }) {
  const c = await find(params);
  return c ? meta(`/work/${c.slug}`, `${c.title}, ${c.concept ? 'case study' : 'project by Psquare'}`, c.line) : {};
}

/* the project's own screens, one after another */
function Reel({ project: c }) {
  const phones = c.sections.flatMap(x => x.phones || []).slice(0, 4), shots = screens(c).slice(0, phones.length ? 5 : 6), names = [...shots.map(s => s[1]), ...(phones.length ? ['On the phone'] : [])];
  return <section className="reel" data-reel="" aria-label="A quick look at the screens">
    <div className={`reel-stage f-${c.field}${c.dir.includes('website') ? ' wide' : ''}`}>
      {shots.map(([file, text], i) => <div key={file} className={`reel-s${i ? '' : ' on'}`}><ProjectImage project={c} file={file} alt={text} eager={i === 0} sizes="(max-width: 760px) 92vw, 80vw" /></div>)}
      {phones.length > 0 && <div className="reel-s reel-ph">{phones.map(([file, text]) => <ProjectImage key={file} project={c} file={file} alt={text} sizes="(max-width: 760px) 40vw, 22vw" />)}</div>}
    </div>
    <div className="reel-bar"><button type="button" className="reel-play" aria-label="Pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="pa" d="M8 5v14M16 5v14" /><path className="pl" d="M8 5l11 7-11 7z" /></svg></button><p>{names[0]}</p>
      <div className="reel-dots">{names.map((text, i) => <button key={text} type="button" aria-label={text} aria-current={i ? undefined : 'true'}><i /></button>)}</div></div>
  </section>;
}

/* one screen that opens larger. Illustrated screens have a closer crop for phones */
function Screen({ project: c, file, text, phone }) {
  const image = <ProjectImage project={c} file={file} alt={text} sizes={phone ? '(max-width: 760px) 44vw, 22vw' : '(max-width: 760px) 92vw, 68vw'} />;
  return <figure className={`scr ${phone ? 'phone' : ''}`} data-shot=""><button type="button" data-zoom="" aria-label={`Enlarge: ${text}`}>
    {c.concept && !file.startsWith('mobile') ? <picture><source media="(max-width:760px)" srcSet={srcSet(`${c.dir}/${file}-m`)} sizes="92vw" width="720" height="840" />{image}</picture> : image}
  </button><figcaption>{text}</figcaption></figure>;
}

function Section({ project: c, data: x }) {
  return <section id={x.id}>
    <div className="h-row"><h2>{x.title}</h2><TradeIcon name={trades[c.slug].icons[x.id]} /></div>
    {x.text && <p>{x.text}</p>}
    {x.chain && <ol className="chain">{x.chain.map(([name, detail]) => <li key={name}><b>{name}</b>{detail && <span>{detail}</span>}</li>)}</ol>}
    {x.list && <ul className="pairs">{x.list.map(([name, detail]) => <li key={name}><b>{name}</b><span>{detail}</span></li>)}</ul>}
    {x.options && <div className="opts">{x.options.map(o => <div key={o.name} className={`option${o.chosen ? ' yes' : ''}`}><div className="wire" aria-hidden="true">{o.wire.map((w, k) => <span key={k} className={`w${k}`}>{w}</span>)}</div><h3>{o.name}</h3><p>{o.text}</p><em>{o.chosen ? 'Chosen' : 'Not chosen'}</em></div>)}</div>}
    {x.phones && <div className="phones">{x.phones.map(([file, text]) => <Screen key={file} project={c} file={file} text={text} phone />)}</div>}
    {x.shots && <div className="scrs">{x.shots.map(([file, text]) => <Screen key={file} project={c} file={file} text={text} />)}</div>}
  </section>;
}

export default async function Project({ params }) {
  const c = await find(params); if (!c) notFound();
  const next = projects[(projects.indexOf(c) + 1) % projects.length], trade = trades[c.slug];
  const summary = c.part ? [...c.summary.slice(0, 2), ['My part', c.part], ...c.summary.slice(2)] : c.summary;
  const facts = [...(trade.industry ? [['Industry', trade.industry]] : []), ...c.facts, ...(c.role ? [['Role', c.role]] : [])];
  const index = <ul>{[['overview', 'Overview'], ...c.sections.map(x => [x.id, x.nav])].map(([id, text]) => <li key={id}><a href={`#${id}`}>{text}</a></li>)}</ul>;
  return <Shell path={`/work/${c.slug}`} active="/work" trade={trade}>
    <div className="progress" aria-hidden="true" />
    <section className="top wrap case-top"><a className="back" href="/work">Back to work</a><h1>{c.title}</h1><p>{c.promise}</p><canvas className="trade-mol" data-mol={trade.shapes.join()} data-cycle="" aria-hidden="true" /></section>
    <div className="wrap"><Reel project={c} />{c.concept && <p className="made">These screens are illustrative and use made-up sample data.</p>}
      <dl className="facts">{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}{c.link && <div><dt>Link</dt><dd><a href={c.link[1]} target="_blank" rel="noopener">{c.link[0]}<span className="vh"> (opens in a new tab)</span></a></dd></div>}</dl></div>
    <div className="wrap case-grid">
      <aside><nav className="idx" aria-label="On this page"><Rider name={trade.rider} />{index}</nav><details className="idx-m"><summary>On this page <Plus /></summary>{index}</details></aside>
      <div className="story">
        <section className="sum" id="overview"><h2>In 30 seconds</h2><dl>{summary.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl></section>
        {c.sections.map(x => <Section key={x.id} project={c} data={x} />)}
      </div>
    </div>
    <section className={`next f-${next.field}`}><a href={`/work/${next.slug}`}><div className="wrap"><span>{`Next project: ${trades[next.slug].label.toLowerCase()}`}</span><h2>{next.title}</h2><Arrow /></div></a></section>
  </Shell>;
}
