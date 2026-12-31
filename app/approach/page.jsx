import ProcessEffects from '@/components/effects/ProcessEffects';
import { Plus, ToolIcon } from '@/components/icons';
import { ContactCta, DesignProcess, Head } from '@/components/shared';
import Shell from '@/components/Shell';
import { meta } from '@/content/meta';
import { aiStages, steps, teamSteps } from '@/content/process';
import { tools } from '@/content/tools';

export const metadata = meta('/approach', 'My process, Aryan Choudhary', 'How I work from an unclear problem to a built product, and where AI fits in.');

export default function Approach() {
  return <Shell path="/approach" effects={<ProcessEffects />}>
    <section className="top wrap"><h1>From tangle to thread</h1><p>My process is a way to remove one kind of confusion at a time. The order matters more than the tools.</p></section>
    <DesignProcess aiHref="#ai" />
    <section className="sec wrap"><Head title="Step by step">The same process as it runs on a real project, from the first call to the built product.</Head>
      <canvas className="mol-band" data-mol="tangle,flow,screen" data-mol-scroll="" aria-hidden="true" />
      <ol className="how">{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol></section>
    <section className="sec tone" id="ai"><div className="wrap cols"><div className="stick"><h2>AI helps. I decide.</h2><p className="lead">AI drafts are cheap, so judgement is where the work is. This is who does what at each stage.</p><p>Confidential client data does not go into AI tools, and AI output is never presented as user research.</p></div>
      <div className="acc">{aiStages.map(([name, ai, me], i) => <details key={name} name="ai" open={i === 0}><summary><h3>{name}</h3><Plus /></summary><div className="acc-in"><dl className="split"><div><dt>AI helps with</dt><dd>{ai}</dd></div><div><dt>I stay responsible for</dt><dd>{me}</dd></div></dl></div></details>)}</div>
    </div></section>
    <section className="sec wrap"><Head title="How a team stays aligned">I coordinate 10+ team members and guide developers through the same five steps on every feature.</Head>
      <div className="team" data-mol-zone=""><canvas data-mol={teamSteps.map(s => s[0]).join()} aria-hidden="true" /><ol className="steps">{teamSteps.map(([shape, name, say]) => <li key={shape} data-shape={shape}><h3>{name}</h3><p>{say}</p></li>)}</ol></div>
    </section>
    <section className="sec wrap"><Head title="Tools I reach for">Seventeen so far, in the order I need them, and what I use each one for.</Head>
      {tools.map(([group, when, list]) => <div key={group} className="kit"><div className="kit-say"><h3>{group}</h3><p>{when}</p></div><ul className={list.length % 2 ? 'three' : undefined}>{list.map(([name, use, tile, colour, mark]) => <li key={name} style={{ '--tb': tile, '--tc': colour }}><ToolIcon mark={mark} /><div><b>{name}</b><span>{use}</span></div></li>)}</ul></div>)}
      <div className="kit"><div className="kit-say"><h3>Up next</h3><p>There is always a next one.</p></div><ul className="one"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18" /></svg><div><b>The one your team uses</b><span>Every tool on this list was new to me once.</span></div></li></ul></div></section>
    <ContactCta />
  </Shell>;
}
