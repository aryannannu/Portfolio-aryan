import { drawings, riders } from '@/content/trades';

const svg = html => ({ __html: html });
export const Arrow = () => <svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
export const Plus = () => <svg className="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
/* small drawing beside a case study heading */
export const TradeIcon = ({ name }) => <svg className="trade" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={svg(drawings[name])} />;
/* the marker that rides along the case study index */
export const Rider = ({ name }) => <i className={`rider r-${name}`} aria-hidden="true"><svg viewBox="0 0 22 26" dangerouslySetInnerHTML={svg(riders[name])} /></i>;
export const ToolIcon = ({ mark }) => <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={svg(mark)} />;
