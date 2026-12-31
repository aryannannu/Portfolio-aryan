import { Head } from './shared';
import { skills, toolTokens } from '@/content/skills';

/* the box of bubbles (effects/play.js) */
export default function Skills() {
  return <section className="sec tone"><div className="wrap"><Head title="Play with my skills">Pick a bubble to read about it, or throw it around. Nothing here can break.</Head>
    <div className="play-wrap"><div className="play-side"><p id="play-say" aria-live="polite"><b>{skills[0][0]}</b><span>{skills[0][2]}</span></p><button type="button" className="btn small" id="shake">Shake the box</button></div>
      <div id="play">{skills.map(([name, colour, say]) => <button key={name} type="button" className={`f-${colour}`} data-say={say}>{name}</button>)}{toolTokens.map(name => <button key={name} type="button" className="tool">{name}</button>)}</div></div>
  </div></section>;
}
