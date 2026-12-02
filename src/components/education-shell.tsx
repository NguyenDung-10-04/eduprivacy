import { Link, useRouterState } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { ShieldCheck, PanelLeftClose, PanelLeftOpen, Menu, X, ArrowUpRight, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sections } from '@/lib/sections';

export function EducationShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current = sections.find((section) => section.path === pathname);
  return <div className={`education-app ${collapsed ? 'sidebar-collapsed' : ''}`}>
    {mobileOpen && <div className="menu-scrim" onClick={() => setMobileOpen(false)} />}
    <aside className={`education-sidebar ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Main navigation">
      <Link to="/" className="brand" onClick={() => setMobileOpen(false)}><span className="brand-mark"><ShieldCheck size={25} /></span><span className="sidebar-label">Edu<span className="text-cyan">Privacy</span><small>AI CAREER GUIDE</small></span></Link>
      <div className="sidebar-divider" />
      <p className="nav-caption sidebar-label">YOUR EXPLORATION</p>
      <nav>{sections.map(({ path, title, icon: Icon }) => <Button key={path} asChild variant="navigation" className={pathname === path ? 'nav-active' : ''} title={collapsed ? title : undefined}><Link to={path} onClick={() => setMobileOpen(false)} aria-current={pathname === path ? 'page' : undefined}><Icon size={19} /><span className="sidebar-label">{title}</span>{pathname === path && <span className="nav-dot sidebar-label" />}</Link></Button>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-note sidebar-label"><LockKeyhole size={20} className="text-cyan" /><strong>Privacy starts with you.</strong><p>A safer digital classroom begins with informed decisions.</p></div><div className="sidebar-bottom-row"><span className="sidebar-label">LEARN. PROTECT. EMPOWER.</span><Button variant="ghost" size="icon" className="desktop-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}</Button><Button variant="ghost" size="icon" className="mobile-close" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X /></Button></div></div>
    </aside>
    <div className="education-main"><header className="app-header"><div className="header-breadcrumb"><Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu /></Button><span>AI Career Guide</span><span className="breadcrumb-slash">/</span><strong>{current?.title ?? 'EduPrivacy'}</strong></div><span className="header-tag"><span /> STUDENT DATA PRIVACY</span></header><main>{children}</main><footer className="app-footer"><Link to="/" className="footer-brand"><ShieldCheck size={17} /> EduPrivacy <span>| AI Career Guide</span></Link><p>Student Data Privacy in Digital Education</p><span className="educational-label">Educational project <ArrowUpRight size={12} /></span></footer></div>
  </div>;
}
