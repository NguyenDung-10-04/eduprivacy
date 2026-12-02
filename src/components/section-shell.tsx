import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sections, type SectionPath } from '@/lib/sections';

export function SectionShell({ path }: { path: SectionPath }) {
  const section = sections.find((item) => item.path === path);
  if (!section) return null;
  const Icon = section.icon;
  return <div className="section-page"><Button asChild variant="ghost" className="back-link"><Link to="/"><ArrowLeft /> Back to home</Link></Button><div className="section-emblem"><Icon size={36} /></div><p className="eyebrow">{section.title}</p><h1>{section.label}</h1><p className="section-description">{section.description}</p><div className="section-status"><Construction size={20} /><div><strong>{path === '/privacy-challenge' ? 'Challenge coming in the next phase' : 'This chapter is coming next'}</strong><p>{path === '/privacy-challenge' ? 'The interactive scenarios are not available yet.' : 'The full learning chapter will be developed in a subsequent phase.'}</p></div></div><Button asChild variant="outline"><Link to="/">Return to the guide <ArrowRight /></Link></Button></div>;
}
