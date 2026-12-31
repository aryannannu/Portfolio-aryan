import { Arrow } from '@/components/icons';
import ProjectImage from '@/components/ProjectImage';
import { Head } from '@/components/shared';

/* the projects that are not in the lift: one line each, the whole row is the link */
export default function MoreProjects({ id, projects, total }) {
  return <section id={id} className="sec wrap"><Head title="And seven more">The rest of the ten: two websites, and five enterprise platforms shown with illustrative screens.</Head>
    <ul className="more">{projects.map(c => <li key={c.slug}><a href={`/work/${c.slug}`}><span className={`more-pic f-${c.field}`}><ProjectImage project={c} file={c.cover[0]} sizes="(max-width: 760px) 96px, 150px" /></span><h3>{c.title}</h3><p>{c.line}</p><Arrow /></a></li>)}</ul>
    <p className="after"><a className="btn" href="/work">{`See all ${total} projects`}</a></p></section>;
}
