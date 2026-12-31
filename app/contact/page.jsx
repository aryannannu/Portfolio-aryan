import { mail, tel } from '@/components/links';
import Shell from '@/components/Shell';
import cfg from '@/content/config';
import { meta } from '@/content/meta';

export const metadata = meta('/contact', 'Contact Aryan Choudhary', 'Get in touch about product design roles, freelance work or a collaboration.');

/* checked and sent by effects/site.js */
export default function Contact() {
  return <Shell path="/contact">
    <section className="wrap contact"><div><h1>Tell me what is tangled.</h1><p className="lead">A role, a project, a half-formed idea: all are welcome. A few honest sentences are enough to start.</p><dl className="reach"><div><dt>Write to me</dt><dd><a className="bigmail" href={mail}>{cfg.email}</a></dd></div><div><dt>Call me</dt><dd><a className="bigmail" href={tel}>{cfg.phone}</a></dd></div></dl></div>
      <form className="panel" id="contact" noValidate data-endpoint={cfg.formEndpoint} data-email={cfg.email}>
        <div className="fld"><label htmlFor="n">Your name</label><input id="n" name="name" autoComplete="name" required aria-describedby="n-e" /><p className="err" id="n-e" /></div>
        <div className="fld"><label htmlFor="e">Email</label><input id="e" name="email" type="email" autoComplete="email" required aria-describedby="e-e" /><p className="err" id="e-e" /></div>
        <div className="fld"><label htmlFor="t">What is it about? (optional)</label><select id="t" name="type"><option value="">Select an option</option>{['Job opportunity', 'Freelance', 'Collaboration', 'Other'].map(t => <option key={t}>{t}</option>)}</select></div>
        <div className="fld"><label htmlFor="m">Message</label><textarea id="m" name="message" rows={6} required minLength={20} aria-describedby="m-h m-e" /><p className="hint" id="m-h">What are you working on, and what is hard about it?</p><p className="err" id="m-e" /></div>
        <div className="hp" aria-hidden="true"><label>Leave this empty<input name="company_site" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="btn" type="submit">Send</button><p className="form-msg" role="status" tabIndex={-1} />
      </form></section>
  </Shell>;
}
