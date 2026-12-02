import { House, ShieldCheck, GraduationCap, Cpu, Fingerprint, Telescope, BookOpen } from 'lucide-react';

export const sections = [
  { path: '/', title: 'Home', icon: House, label: 'Your guide to student data privacy', description: 'Discover the people protecting personal information in digital education.' },
  { path: '/career-overview', title: 'Career Overview', icon: ShieldCheck, label: 'The people behind your privacy', description: 'Cybersecurity & Data Privacy Specialists protect student information, assess privacy risks, prevent unauthorized access, and support responsible technology practices in education.' },
  { path: '/education-skills', title: 'Education & Skills', icon: GraduationCap, label: 'Build the skills to make a difference', description: 'Explore the learning pathways and technical, analytical, and communication skills behind a career in student data privacy.' },
  { path: '/ai-technology', title: 'AI & Technology', icon: Cpu, label: 'Smarter learning. Responsible technology.', description: 'AI-powered learning platforms, digital classrooms, and student analytics bring new possibilities—and new questions about how personal information is collected and used.' },
  { path: '/privacy-challenge', title: 'Privacy Challenge', icon: Fingerprint, label: 'Would You Protect 200 Students?', description: 'You are responsible for protecting student information. Can you make the right cybersecurity decisions?' },
  { path: '/future-of-career', title: 'Future of Career', icon: Telescope, label: 'A future built on trust', description: 'Discover how evolving educational technology and artificial intelligence are shaping the work of student data privacy professionals.' },
  { path: '/resources', title: 'Resources', icon: BookOpen, label: 'Keep your curiosity secure', description: 'A dedicated space for learning materials about cybersecurity, responsible AI, and privacy in digital education.' },
] as const;
export type SectionPath = (typeof sections)[number]['path'];
export function sectionHead(path: SectionPath) {
  const section = sections.find((item) => item.path === path);
  const title = `${section?.title ?? 'Home'} | EduPrivacy`;
  const description = section?.description ?? 'A student guide to privacy in digital education.';
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
