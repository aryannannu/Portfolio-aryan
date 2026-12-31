import { craftSteps } from '@/content/home';
import { Head } from '../shared';

/* one small feature, from a question to a buildable screen */
export default function Craft({ id }) {
  return <section id={id} className="sheet" data-sheet="">
    {/* a question mark that turns into a flow and then a screen as the page scrolls */}
    <canvas className="sheet-mol" data-mol="ask,flow,screen" data-mol-scroll="rest" aria-hidden="true" />
    <div className="wrap">
    <Head title="From question to screen">How I take one small feature from a first question to something a developer can build. Pick a step to see it change.</Head>
    <div className="craft" data-step="3">
      <div className="craft-side"><div className="craft-steps" role="group" aria-label="Design steps">{craftSteps.map(([name, say], i) => <button key={name} type="button" data-say={say} aria-pressed={i === 3}>{name}</button>)}</div><p className="craft-say" aria-live="polite">{craftSteps[3][1]}</p></div>
      <div className="craft-stage" aria-hidden="true">
        <div className="cr-notes"><p>Who approves it?</p><p>What if the manager is away too?</p><p>How many days are left?</p><p>What if it is not enough?</p></div>
        <div className="cr-flow"><span>Pick dates</span><span className="ask">Enough days left?</span><span>Manager is asked</span><span className="end">Leave approved</span><span className="no">No: offer fewer days</span><span className="no away">Away: ask the next lead</span></div>
        <div className="cr-phone cr-l"><b className="cr-t">You are offline</b><p>Your dates are saved here. We will send the request when you are back.</p><span className="cr-btn">Try again</span></div>
        <div className="cr-phone cr-r"><b className="cr-t">Request sent</b><p>Meera will reply by Thursday. You can still change the dates.</p><span className="cr-btn">See request</span></div>
        <div className="cr-phone cr-main"><b className="cr-t"><i>Ask for leave</i></b><div className="cr-days">{[9, 10, 11, 12, 13, 14, 15].map(n => <span key={n} className={n > 10 && n < 14 ? 'on' : undefined}><i>{n}</i></span>)}</div><p className="cr-big"><i>3 days</i></p><p><i>You will have 9 days left this year.</i></p><div className="cr-row"><i>Goes to</i><i>Meera Nair</i></div><span className="cr-btn"><i>Send request</i></span></div>
      </div>
    </div>
    <p className="note">An example feature with fictional data.</p>
    </div>
  </section>;
}
