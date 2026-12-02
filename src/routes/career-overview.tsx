import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import {
  ShieldCheck, Lock, Database, GraduationCap, Activity, HeartPulse, KeyRound, AlertTriangle, ChevronDown,
  Radar, UserCheck, ClipboardCheck, Scale, AppWindow, Siren, Users, Clock, Info, Bot, CheckCircle2, XCircle,
  HeartHandshake, School, Sparkles, ArrowRight, RotateCcw, Network, BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sectionHead } from '@/lib/sections';
import { quizQuestions, scoreQuiz } from '@/lib/career-quiz';

export const Route = createFileRoute('/career-overview')({
  head: () => sectionHead('/career-overview'),
  component: CareerOverview,
});

const basics = [
  { icon: ShieldCheck, title: 'What is cybersecurity?', text: 'Keeping computers, networks, and accounts safe from hackers, malware, and anyone who should not get in.' },
  { icon: Lock, title: 'What is data privacy?', text: 'Making sure personal information is only collected, used, shared, and kept in appropriate ways.' },
  { icon: GraduationCap, title: 'Why student data matters', text: 'Student records describe young people and can follow them for years. Many students cannot fully control how their data is used.' },
  { icon: Network, title: 'Why digital education needs it', text: 'Learning apps, online classrooms, and AI tools collect more information than paper ever did, often through outside companies.' },
];
const dataTypes = [
  { icon: UserCheck, title: 'Personal Information', text: 'Student names, addresses, email addresses, and identification details.' },
  { icon: GraduationCap, title: 'Academic Records', text: 'Grades, examination results, attendance, and learning progress.' },
  { icon: Activity, title: 'Behavioral Data', text: 'Learning activities, platform usage, interaction history, and learning patterns.' },
  { icon: HeartPulse, title: 'Sensitive Information', text: 'Information that may reveal health conditions, disability accommodations, or other sensitive circumstances.' },
  { icon: KeyRound, title: 'Authentication Data', text: 'Usernames, passwords, account credentials, and access information.' },
];
const duties = [
  { icon: Database, title: 'Data Protection', text: 'Protect student databases and confidential educational records.', detail: 'This can include encrypting data, setting up backups, and making sure records are stored only where they should be.' },
  { icon: Radar, title: 'Threat Detection', text: 'Identify suspicious activities, malware, phishing, and unauthorized access.', detail: 'Specialists watch alerts and activity logs to spot warning signs early, like unusual logins or suspicious emails.' },
  { icon: UserCheck, title: 'Access Management', text: 'Ensure that only authorized individuals can access student information.', detail: 'They set permissions so each person sees only what their role requires, and remove access when it is no longer needed.' },
  { icon: ClipboardCheck, title: 'Security Auditing', text: 'Evaluate the security of school systems and digital platforms.', detail: 'Audits look for weak settings, outdated software, and gaps between policy and real practice.' },
  { icon: Scale, title: 'Privacy Compliance', text: 'Help institutions follow applicable privacy requirements, including FERPA in the United States.', detail: 'FERPA is a U.S. federal law that protects the privacy of student education records. Requirements differ by country and region.' },
  { icon: AppWindow, title: 'Vendor Assessment', text: 'Review third-party educational applications before schools adopt them.', detail: 'They ask: What data does this app collect? Where is it stored? Who does the company share it with? How long is it kept?' },
  { icon: Siren, title: 'Incident Response', text: 'Investigate and respond to potential data breaches.', detail: 'When something goes wrong, they contain the problem, find out what happened, and help inform the right people.' },
  { icon: Users, title: 'Staff Awareness', text: 'Educate teachers and employees about safe data handling.', detail: 'Training helps staff recognize phishing, use strong passwords, and share student information carefully.' },
];
const day = [
  ['08:30', 'Review security alerts and system activity.'],
  ['09:30', 'Investigate suspicious access attempts.'],
  ['11:00', 'Evaluate a new educational application.'],
  ['13:00', 'Review student data protection policies.'],
  ['14:30', 'Meet with school administrators and IT staff.'],
  ['16:00', 'Prepare security reports and recommendations.'],
] as const;
const risks = ['Unauthorized access.', 'Excessive data collection.', 'Unclear third-party data sharing.', 'Inappropriate retention of student information.', 'Potential exposure of confidential records.'];
const steps = ['Assess the information being collected.', "Review the application's privacy and security practices.", 'Check school policies and applicable legal requirements.', 'Minimize or de-identify student information where appropriate.', 'Recommend approved tools and appropriate access controls.', 'Monitor the application after deployment.'];
const impact = [
  { icon: HeartHandshake, title: 'Protecting Student Trust', text: 'Students and families share information expecting it to be handled with care. Specialists help keep that promise.' },
  { icon: School, title: 'Supporting Safe Digital Learning', text: 'Secure systems let students and teachers focus on learning instead of worrying about their accounts and records.' },
  { icon: Sparkles, title: 'Making Responsible AI Possible', text: 'AI tools need data. Specialists help schools use AI while limiting what is shared and how it is used.' },
];

function SectionTitle({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return <><p className="section-kicker">{kicker}</p><h2>{title}</h2>{lead && <p className="career-lead">{lead}</p>}</>;
}

function Duties() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="duty-list">{duties.map(({ icon: Icon, title, text, detail }, i) => {
    const isOpen = open === i;
    return <div key={title} className={`duty-item ${isOpen ? 'open' : ''}`}>
      <Button variant="ghost" className="duty-toggle" aria-expanded={isOpen} aria-controls={`duty-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
        <span className="duty-num">0{i + 1}</span><Icon className="text-cyan" />{title}<ChevronDown className="chev" />
      </Button>
      {isOpen && <div id={`duty-${i}`} className="duty-body"><p style={{ margin: '0 0 6px', color: 'var(--foreground)' }}>{text}</p>{detail}</div>}
    </div>;
  })}</div>;
}

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answered = Object.keys(answers).length;
  const score = scoreQuiz(answers);
  return <div className="quiz">
    {quizQuestions.map((q, qi) => {
      const chosen = answers[qi];
      const done = chosen !== undefined;
      return <div key={q.question} className="quiz-card">
        <h3>{qi + 1}. {q.question}</h3>
        <div className="quiz-options" role="group" aria-label={`Question ${qi + 1} options`}>
          {q.options.map((opt, oi) => {
            const state = done ? (oi === q.correct ? 'correct' : oi === chosen ? 'wrong' : '') : '';
            return <Button key={opt} variant="outline" className={`quiz-option ${state}`} disabled={done} onClick={() => setAnswers({ ...answers, [qi]: oi })}>
              {state === 'correct' && <CheckCircle2 />}{state === 'wrong' && <XCircle />}{opt}
            </Button>;
          })}
        </div>
        {done && <p className={`quiz-feedback ${chosen === q.correct ? '' : 'is-wrong'}`} aria-live="polite"><strong>{chosen === q.correct ? 'Correct! ' : 'Not quite. '}</strong>{q.explanation}</p>}
      </div>;
    })}
    <div className="quiz-score" aria-live="polite">
      <span>{answered < quizQuestions.length ? `Answered ${answered} of ${quizQuestions.length}` : 'Quiz complete!'} · Score: <strong>{score} / {quizQuestions.length}</strong></span>
      {answered > 0 && <Button variant="ghost" onClick={() => setAnswers({})}><RotateCcw /> Try again</Button>}
    </div>
  </div>;
}

function CareerOverview() {
  return <div className="career-page">
    <section className="career-intro">
      <div><p className="eyebrow"><ShieldCheck size={13} /> Career Overview</p>
        <h1>Inside the Career: <span>Cybersecurity &amp; Data Privacy Specialist</span></h1>
        <p>A Cybersecurity &amp; Data Privacy Specialist working in digital education helps educational institutions protect student information, secure digital learning environments, and ensure that personal data is handled responsibly.</p></div>
      <div className="section-emblem"><ShieldCheck size={36} /></div>
    </section>

    <section className="career-section">
      <SectionTitle kicker="01 · Understanding the profession" title="Two jobs that work as a team" />
      <div className="card-grid">{basics.map(({ icon: Icon, title, text }) => <div key={title} className="info-card"><div className="highlight-icon"><Icon size={19} /></div><h3>{title}</h3><p>{text}</p></div>)}</div>
      <div className="compare-diagram">
        <div className="compare-side"><strong><ShieldCheck size={18} /> Cybersecurity</strong><p>Protecting systems, networks, and information against unauthorized access and attacks.</p></div>
        <div className="compare-plus" aria-hidden>+</div>
        <div className="compare-side privacy"><strong><Lock size={18} /> Data Privacy</strong><p>Ensuring personal information is collected, used, shared, and retained appropriately.</p></div>
      </div>
    </section>

    <section className="career-section">
      <SectionTitle kicker="02 · What needs protection?" title="The information behind every student" lead="Schools hold many kinds of student data. Each one needs care." />
      <div className="card-grid">{dataTypes.map(({ icon: Icon, title, text }) => <div key={title} className="info-card"><div className="highlight-icon"><Icon size={19} /></div><h3>{title}</h3><p>{text}</p></div>)}</div>
      <div className="harm-note"><AlertTriangle size={18} /><p style={{ margin: 0 }}><strong>Why exposure hurts: </strong>leaked records can lead to identity theft, hacked accounts, embarrassment, bullying, or unfair judgments about a student. Once private information is out, it can be very hard to take back.</p></div>
    </section>

    <section className="career-section">
      <SectionTitle kicker="03 · Daily responsibilities" title="Eight things specialists do" lead="Tap a responsibility to learn more." />
      <Duties />
    </section>

    <section className="career-section">
      <SectionTitle kicker="04 · A day in the life" title="What a workday could look like" />
      <span className="illustrative-tag"><Info size={12} /> Illustrative example only — real schedules vary by role and organization.</span>
      <ol className="timeline">{day.map(([time, task]) => <li key={time}><time><Clock size={12} style={{ display: 'inline', marginRight: 5 }} />{time}</time><span>{task}</span></li>)}</ol>
    </section>

    <section className="career-section">
      <SectionTitle kicker="05 · Real-world case study" title="Learning from a common mistake" />
      <div className="case-study">
        <p className="section-kicker" style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Bot size={12} /> Scenario</p>
        <h3>The School That Accidentally Exposed Student Data</h3>
        <p>A school introduces an AI-powered tutoring application. Teachers upload student names, grades, and learning records to generate personalized feedback. However, the school has not properly evaluated how the application stores or processes student information.</p>
        <div className="case-columns">
          <div><h4><AlertTriangle size={15} className="text-destructive" /> The risks</h4><ul className="risk-list">{risks.map((r) => <li key={r}><XCircle size={14} />{r}</li>)}</ul></div>
          <div><h4><ShieldCheck size={15} className="text-cyan" /> How a specialist responds</h4><ol className="step-list">{steps.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol></div>
        </div>
      </div>
    </section>

    <section className="career-section">
      <SectionTitle kicker="06 · Why this career matters" title="Work that builds trust" />
      <div className="highlight-grid" style={{ marginTop: 0 }}>{impact.map(({ icon: Icon, title, text }) => <div key={title} className="highlight-card"><div className="highlight-icon"><Icon size={19} /></div><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>

    <section className="career-section">
      <SectionTitle kicker="07 · Knowledge check" title="Test what you learned" lead="Pick an answer to see instant feedback." />
      <Quiz />
      <div className="hero-actions" style={{ marginTop: 24 }}>
        <Button asChild><Link to="/education-skills">Next: Education &amp; Skills <ArrowRight /></Link></Button>
        <Button asChild variant="outline"><Link to="/resources"><BookOpen /> Resources</Link></Button>
      </div>
    </section>
  </div>;
}
