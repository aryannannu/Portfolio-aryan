import { stops } from '@/content/home';

/* the strip of dots on the right: shows the current section and jumps to any other (effects/site.js) */
export default function Rail() {
  return <nav className="rail" aria-label="Sections on this page">
    <button type="button" className="rail-btn" aria-expanded="false" aria-controls="rail-list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h8" /></svg><span className="vh">Sections, now at </span><span className="rail-now">{stops[0][1]}</span></button>
    <ol id="rail-list">{stops.map(([id, text], i) => <li key={id}><a href={`#s-${id}`} aria-current={i ? undefined : 'true'}><span>{text}</span><i /></a></li>)}</ol>
    <b className="rail-tip" aria-hidden="true" />
  </nav>;
}
