import ProjectCard from '@/components/ProjectCard';
import { ContactCta, Head } from '@/components/shared';
import Shell from '@/components/Shell';
import { meta } from '@/content/meta';
import { platforms, psquare } from '@/content/projects';

export const metadata = meta('/work', 'Work, Aryan Choudhary', 'Products and websites from Psquare: elevators, architecture, HR, procurement, real estate, workflow and construction.');

const Cards = ({ list: [main, ...rest], first }) => <><ProjectCard project={main} big first={first} /><div className="two">{rest.map(c => <ProjectCard key={c.slug} project={c} />)}</div></>;

export default function Work() {
  return <Shell path="/work">
    <section className="top wrap"><h1>Selected work</h1><p>Ten products where the hard part is how the pieces fit together.</p></section>
    <section className="wrap work-list"><h2 className="vh">Projects</h2><Cards list={psquare} first /></section>
    <section className="sec wrap work-list"><Head title="Enterprise platforms">Five systems for people, purchasing, property, process and construction. Their screens are illustrative.</Head><Cards list={platforms} /></section>
    <ContactCta />
  </Shell>;
}
