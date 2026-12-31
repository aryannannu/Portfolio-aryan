import AboutEffects from '@/components/effects/AboutEffects';
import Skills from '@/components/Skills';
import { ContactCta, Education, Experience, Head, Photo, Places } from '@/components/shared';
import { resume } from '@/components/links';
import Shell from '@/components/Shell';
import { meta } from '@/content/meta';

export const metadata = meta('/about', 'About Aryan Choudhary', 'Product designer and UX team lead working on SaaS and enterprise products.');

export default function About() {
  return <Shell path="/about" effects={<AboutEffects />}>
    <section className="wrap about-top"><div><h1>Hi, I am Aryan.</h1><p className="lead">I am a product designer &amp; UX team lead. I turn complicated business operations into software people can follow without a manual.</p><p>I studied computer applications before design, and it still shows. I ask how the records connect before I ask what the page looks like. For the past three years I have worked on SaaS and enterprise products, the kind with many roles, long processes and real consequences when something is unclear.</p><p>I stay with the work from the first conversation to the built screen, including the part where a developer finds the case nobody thought of.</p><Places /><div className="btns"><a className="btn" {...resume}>View resume</a><a className="btn ghost" href="/contact">Contact me</a></div></div><Photo eager /></section>
    <Skills />
    <section className="sec wrap"><Head title="What I believe" /><ul className="beliefs"><li><h3>Simple is a result</h3><p>Complexity does not disappear. Someone has to carry it, and that should be the design, not the user.</p></li><li><h3>Real operations first</h3><p>I design for the busy Tuesday with missing data, not for the perfect demo.</p></li><li><h3>Ask early</h3><p>Developers and stakeholders join before the design is finished, while their answers can still change it.</p></li><li><h3>Assumptions get a label</h3><p>If we have not checked something, we say so and plan how to find out.</p></li></ul></section>
    <section className="sec tone"><div className="wrap cols"><div><h2>Clear direction, calm team</h2></div><div className="prose"><p>I coordinate 10+ team members. In practice that means short briefs, regular reviews and decisions written down where everyone can find them.</p><p>With developers I cover three things: what the design intends, how it should behave, and what matters most if time runs out. Then I check the built version with them.</p></div></div></section>
    <section className="sec wrap"><Head title="Experience" /><Experience /></section><section className="sec wrap"><Head title="Education" /><Education /></section>
    <ContactCta />
  </Shell>;
}
