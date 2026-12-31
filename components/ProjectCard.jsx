import { deck, label, trades } from '@/content/projects';
import { Arrow } from './icons';
import ProjectImage from './ProjectImage';

/* title, one line and the way in: used on cards and in the lift */
export const ProjectText = ({ project: c }) => <><h3><a href={`/work/${c.slug}`}>{c.title}</a></h3><p>{c.line}</p>{c.role && <p className="by">My part: {c.role}</p>}<span className="st-go" aria-hidden="true">View project <Arrow /></span></>;

/* move across the picture to go through the screens (effects/site.js) */
export default function ProjectCard({ project: c, big, first }) {
  const upward = trades[c.slug].rider === 'lift' || c.slug === 'construction-erp', phone = c.cover[1], shots = deck(c);
  return <article className={`card${big ? ' big' : ''}`} data-deck="scrub">
    <div className={`card-pic f-${c.field}`} aria-hidden="true">
      <div className={`pic f-${c.field}${phone ? ' duo' : ''}${upward ? ' upward' : ''}`}>
        <div className="pic-main">{shots.map(([file], i) => <ProjectImage key={file} project={c} file={file} eager={first && i === 0} className={i ? undefined : 'on'} sizes={big ? '(max-width: 760px) 92vw, 60vw' : '(max-width: 760px) 92vw, 46vw'} />)}</div>
        {phone && <ProjectImage project={c} file={phone} className="pic-phone" sizes="(max-width: 760px) 28vw, 15vw" />}
      </div>
      <div className="scrub"><b>{label(c, 0)}</b><span>{shots.map(([file], i) => <i key={file} data-t={label(c, i)} className={i ? undefined : 'on'} />)}</span></div>
    </div>
    <div className="card-txt"><ProjectText project={c} /></div>
  </article>;
}
