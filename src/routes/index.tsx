import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ShieldCheck, Shield, ScanLine, BrainCircuit, Fingerprint, Sparkles, LockKeyhole, Monitor, ChartNoAxesCombined } from 'lucide-react';
import { Button } from '@/components/ui/button';
import classroom from '@/assets/eduprivacy-classroom.png.asset.json';
import { sectionHead } from '@/lib/sections';

export const Route = createFileRoute('/')({
  head: () => sectionHead('/'),
  component: Index,
});

const highlights = [
  { icon: Shield, title: 'Protect Student Information', description: 'Keep personal records, learning data, and digital identities safe from unauthorized access.' },
  { icon: ScanLine, title: 'Detect Cyber Threats', description: 'Identify vulnerabilities and respond to threats before they disrupt learning.' },
  { icon: BrainCircuit, title: 'Ensure Responsible AI', description: 'Help schools use artificial intelligence fairly, transparently, and with privacy in mind.' },
];

function Index() {
  return <>
    <section className="home-hero" aria-labelledby="home-heading">
      <img className="hero-image" src={classroom.url} alt="A glowing security shield protecting connected student profiles, classroom technology, and educational data" fetchPriority="high" />
      <div className="hero-content">
        <p className="eyebrow"><ShieldCheck size={13} /> YOUR FUTURE. THEIR DIGITAL SAFETY.</p>
        <h1 id="home-heading">Your Data.<br />Your Education.<br /><span>Your Privacy.</span></h1>
        <p className="hero-description">Discover how cybersecurity and data privacy specialists protect students in the age of digital education and artificial intelligence.</p>
        <div className="hero-actions"><Button variant="hero" asChild><Link to="/career-overview">Explore the Career <ArrowRight /></Link></Button><Button variant="heroOutline" asChild><Link to="/privacy-challenge"><Fingerprint /> Take the Privacy Challenge</Link></Button></div>
        <p className="hero-note"><LockKeyhole size={11} /> A career with purpose. A digital world with trust.</p>
      </div>
    </section>
    <div className="home-content">
      <section className="intro-section" aria-labelledby="career-heading">
        <p className="section-kicker">MEET THE PROFESSION</p>
        <div className="section-heading"><div><h2 id="career-heading">Who Protects Your Digital Identity?</h2><p>Cybersecurity &amp; Data Privacy Specialists help educational institutions protect student information, prevent unauthorized access, assess privacy risks, and maintain responsible technology practices.</p></div><Button asChild variant="link" className="text-action"><Link to="/career-overview">Meet the specialists <ArrowRight /></Link></Button></div>
        <div className="highlight-grid">{highlights.map(({ icon: Icon, title, description }) => <article key={title} className="highlight-card"><div className="highlight-icon"><Icon size={21} /></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="ai-section" aria-labelledby="ai-heading"><div><p className="section-kicker">THE CHANGING CLASSROOM</p><h2 id="ai-heading">Education Is Becoming Smarter.<br />Is It Becoming Safer?</h2><p>From personalized AI tutors to connected classrooms, technology is transforming how we learn. Every new possibility brings a responsibility to protect the data behind it.</p><Button asChild variant="link" className="text-action"><Link to="/ai-technology">Explore AI &amp; Technology <ArrowRight /></Link></Button></div><div className="technology-list"><div className="technology-row"><BrainCircuit size={22} /><div><strong>AI-powered learning</strong><span>Personalized experiences. Personal information.</span></div></div><div className="technology-row"><Monitor size={22} /><div><strong>Digital classrooms</strong><span>Connected learning needs connected protection.</span></div></div><div className="technology-row"><ChartNoAxesCombined size={22} /><div><strong>Student analytics</strong><span>Meaningful insights. Responsible data practices.</span></div></div></div></section>
      <section className="challenge-preview" aria-labelledby="challenge-heading"><div className="challenge-icon"><Fingerprint size={35} /></div><div className="challenge-copy"><p className="section-kicker"><Sparkles size={10} className="inline mr-1" /> THE PRIVACY CHALLENGE</p><h2 id="challenge-heading">Would You Protect 200 Students?</h2><p>You are responsible for protecting student information. Can you make the right cybersecurity decisions?</p></div><Button asChild variant="hero"><Link to="/privacy-challenge">Start Challenge <ArrowRight /></Link></Button></section>
    </div>
  </>;
}
