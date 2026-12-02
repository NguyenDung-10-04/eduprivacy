import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';

export function LearningPage({ kicker, title, intro, children, next, nextLabel }: { kicker: string; title: string; intro: string; children: ReactNode; next?: string; nextLabel?: string }) {
  return <div className="learning-page">
    <header className="learning-hero"><p className="section-kicker">{kicker}</p><h1>{title}</h1><p>{intro}</p></header>
    {children}
    {next && <div className="learning-next"><div><BookOpen size={19}/><span>Continue exploring</span></div><Link to={next as never}>{nextLabel ?? 'Next section'} <ArrowRight size={16}/></Link></div>}
    <p className="learning-note"><CheckCircle2 size={14}/> Educational information. Requirements and practices may vary by location and institution.</p>
  </div>;
}
export function LearningSection({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return <section className="learning-section"><div className="learning-section-heading"><h2>{title}</h2>{lead && <p>{lead}</p>}</div>{children}</section>;
}
export function InfoGrid({ items }: { items: { icon: ReactNode; title: string; text: string; tag?: string }[] }) {
  return <div className="learning-grid">{items.map((item) => <article className="learning-card" key={item.title}><div className="learning-card-icon">{item.icon}</div>{item.tag && <span className="learning-tag">{item.tag}</span>}<h3>{item.title}</h3><p>{item.text}</p></article>)}</div>;
}
