import { deck, label, shortNames, trades } from '@/content/projects';
import { ProjectText } from '../ProjectCard';
import ProjectImage from '../ProjectImage';

/* a plain list of projects, which effects/lift.js turns into a lift with one room for each */
const fit = c => ({ '--c': shortNames[c.slug].length });

function Room({ project: c }) {
  const [main, ...side] = deck(c).slice(0, 3), name = shortNames[c.slug];
  return <li className={`room f-${c.field}`} data-shape={trades[c.slug].shapes[0]} style={fit(c)}>
    <div className="view"><div className="lens"><div className="cam">
      <i className="w w-b"><b aria-hidden="true">{name}</b></i><i className="w w-l" /><i className="w w-r" /><i className="w w-f" /><i className="w w-c" />
      {side.map(([file], k) => <button key={file} type="button" className={`sc s${k + 1}`} aria-label={`Bring ${label(c, k + 1)} to the middle`}><ProjectImage project={c} file={file} sizes="(max-aspect-ratio: 1/1) 60vw, 34vw" /><span aria-hidden="true">{label(c, k + 1)}</span></button>)}
      <a className="sc s0" href={`/work/${c.slug}`} tabIndex={-1} aria-hidden="true" data-t={label(c, 0)}><ProjectImage project={c} file={main[0]} sizes="(max-aspect-ratio: 1/1) 92vw, 46vw" /></a>
      {c.cover[1] && <div className="ph" aria-hidden="true"><ProjectImage project={c} file={c.cover[1]} sizes="(max-aspect-ratio: 1/1) 34vw, 16vw" /></div>}
    </div></div></div>
    <div className="room-say"><ProjectText project={c} /></div>
  </li>;
}

export default function Lift({ id, projects }) {
  return <section id={id} className="lift" data-lift="" aria-label="Selected projects" style={{ '--n': projects.length }}><div className="lift-pin">
    <ol>{projects.map(c => <Room key={c.slug} project={c} />)}</ol>
    <div className="doors" aria-hidden="true">{['l', 'r'].map(side => <div key={side} className={`door door-${side}`}><b>{projects.toReversed().map(c => <span key={c.slug} style={fit(c)}>{shortNames[c.slug]}</span>)}</b></div>)}</div>
    <button type="button" className="lift-skip">Skip section<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v14M5 11l7 7 7-7" /></svg></button>
    <div className="lift-side">
      <div className="lift-top" aria-hidden="true"><span className="lift-num">1</span><canvas className="lift-mol" /><svg viewBox="0 0 40 40"><path d="M20 34V7M8 19 20 7l12 12" /></svg></div>
      <div className="lift-keys" role="group" aria-label="Choose a floor">{projects.map((c, k) => <button key={c.slug} type="button" aria-pressed={k === 0}><i>{k + 1}</i><span>{shortNames[c.slug]}</span></button>)}</div>
    </div>
  </div></section>;
}
