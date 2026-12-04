import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Building2, Landmark, GraduationCap, 
  ShieldCheck, Heart, CheckCircle2, ArrowRight, Calendar 
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

const stakeholderExperiences = [
  {
    id: 'administrators',
    label: 'Administrators',
    eyebrow: 'Institutional clarity',
    title: 'See the whole madrasa, not just the paperwork.',
    detail: 'Bring enrollment, attendance, fees, staff activity, and learning progress into a shared operational view.',
    icon: ShieldCheck,
    capabilities: ['Daily attendance overview', 'Progress and performance reports', 'Staff and class coordination'],
  },
  {
    id: 'teachers',
    label: 'Teachers',
    eyebrow: 'More time to teach',
    title: 'Make the lesson record part of the lesson.',
    detail: 'Keep class rosters, daily Qur’an work, revision tasks, and teacher notes close at hand.',
    icon: GraduationCap,
    capabilities: ['Quick lesson records', 'Hifz and revision tracking', 'Clear class assignments'],
  },
  {
    id: 'students',
    label: 'Students',
    eyebrow: 'A clear learning path',
    title: 'Make the next milestone easy to see.',
    detail: 'Connect memorization, revision, evaluations, and assigned work into a meaningful learning journey.',
    icon: BookOpen,
    capabilities: ['Personal progress history', 'Assigned work and revision', 'Evaluation feedback'],
  },
  {
    id: 'parents',
    label: 'Parents',
    eyebrow: 'A closer partnership',
    title: 'Keep families part of the progress.',
    detail: 'Give parents a simple way to follow attendance, learning milestones, announcements, and teacher feedback.',
    icon: Heart,
    capabilities: ['Learning updates', 'Attendance and announcements', 'Teacher communication'],
  },
];

export default function SolutionsPage() {
  const [activeAudienceId, setActiveAudienceId] = useState(() => {
    if (typeof window === 'undefined') return 'administrators';
    const hash = window.location.hash.slice(1);
    const aliases = { principals: 'administrators' };
    return stakeholderExperiences.some((item) => item.id === hash) ? hash : aliases[hash] || 'administrators';
  });
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === 'undefined') return 'quran-schools';
    const aliases = {
      tahfeez: 'quran-schools',
      fulltime: 'islamic-schools',
      principals: 'administrators',
      parents: 'teachers-parents',
    };
    const hash = window.location.hash.slice(1);
    return aliases[hash] || hash || 'quran-schools';
  });

  const solutions = [
    {
      id: 'quran-schools',
      title: "Qur'an & Tahfeez Schools",
      badge: 'Tahfeez Academies',
      icon: BookOpen,
      lead: 'Purpose-built for intensive Qur’an memorization, continuous Muraja’ah revision, and Tajweed mastery.',
      challenge: 'Tahfeez requires precise daily tracking of Surahs, Ayahs, and Juz. Traditional school software cannot distinguish between new memorization and revision, leading to forgotten verses.',
      solution: 'IqraHub tracks Sabaq, Sabqi, and Manzil / Muraja’ah separately. Ustadhs log daily retention scores in seconds, and predictive AI warns when previously memorized Surahs need immediate review.',
      features: [
        'Detailed Sabaq, Sabqi, and Manzil / Muraja’ah logging',
        'Ayah-by-ayah memorization velocity tracking',
        'Tajweed evaluation rubrics with qualitative notes',
        'Live parent notifications for completed Juz milestones',
        'Oral exam preparation checklists',
      ],
      quote: {
        text: "IqraHub transformed our Tahfeez program. We have 180 full-time Hifz students, and our revision retention rate jumped by over 30% in one semester.",
        author: "Sheikh Yusuf Warsame",
        role: "Director of Tahfeez, Al-Furqan Academy",
      },
    },
    {
      id: 'madrasas',
      title: 'Traditional Madrasas',
      badge: 'Comprehensive Curriculum',
      icon: Landmark,
      lead: 'Manage multi-disciplinary Islamic studies alongside daily Qur’an recitation.',
      challenge: 'Madrasas often juggle multiple subjects—Qur’an, Arabic, Fiqh, Hadith, and Seerah—across hundreds of students with different arrival times and varying halaqah sizes.',
      solution: 'IqraHub brings unified organization: streamlined student rosters, attendance roll calls, examination grading across subjects, and parent communication under one roof.',
      features: [
        'Multi-subject curriculum support (Qur’an, Arabic, Islamic Studies)',
        'Flexible halaqah scheduling (Shift-based & evening programs)',
        'Standardized grading scales for written and oral exams',
        'Centralized fee collection and payment tracking',
        'Teacher workload and halaqah room allocation',
      ],
      quote: {
        text: "Managing 600 students across morning and afternoon shifts was overwhelming on paper. IqraHub gave our administration clarity and peace of mind.",
        author: "Ustadh Mohamed Abdi",
        role: "Head Administrator, Darul Uloom Madrasa",
      },
    },
    {
      id: 'centers',
      title: 'Islamic Educational Centers',
      badge: 'Community Institutions',
      icon: Building2,
      lead: 'Tailored for community weekend programs, evening youth halaqahs, and adult education.',
      challenge: 'Community centers struggle with irregular student attendance, volunteer teacher turnover, and delayed tuition collection.',
      solution: 'IqraHub enables effortless volunteer teacher onboarding, digital roll call that takes seconds, automated absentee alerts, and digital invoice reminders that parents can view on mobile.',
      features: [
        'Weekend-only or evening program scheduling options',
        'Rapid teacher onboarding with intuitive minimal interfaces',
        'Automated parent absence alerts to boost attendance regularity',
        'Digital tuition payment tracking and receipts',
        'Community-wide broadcast announcements',
      ],
      quote: {
        text: "Our weekend Islamic school runs smoothly now. Volunteer Ustadhs learn the system in 5 minutes, and parents love receiving daily lesson updates.",
        author: "Fatima Noor",
        role: "Board Member, Al-Huda Community Center",
      },
    },
    {
      id: 'islamic-schools',
      title: 'Full-Time Islamic Schools (K-12)',
      badge: 'Accredited Schools',
      icon: GraduationCap,
      lead: 'Seamlessly integrate your Qur’anic department with institutional standards.',
      challenge: 'Full-time schools often have great academic software for general subjects, but nothing built for the unique pedagogical needs of their daily Qur’an and Islamic studies classes.',
      solution: 'IqraHub delivers the specialized Qur’anic management platform that seamlessly fits alongside formal K-12 institutional reporting, exams, and parent portals.',
      features: [
        'Formal academic year and grading period configurations',
        'Comprehensive transcripts and printable achievement certificates',
        'Granular role-based permissions (Admins, Department Heads, Ustadhs)',
        'Auditable attendance and fee ledgers',
        'Multi-campus oversight capability',
      ],
      quote: {
        text: "Finally, a system that treats Qur’anic studies with the institutional rigor and modern software quality our accredited school requires.",
        author: "Dr. Hassan Jama",
        role: "Principal, Al-Ihsan Integrated Islamic Academy",
      },
    },
    {
      id: 'administrators',
      title: 'Educational Administrators',
      badge: 'Leadership & Boards',
      icon: ShieldCheck,
      lead: 'Bird’s-eye visibility over enrollment, financial health, staff performance, and retention.',
      challenge: 'Principals and board members cannot steer their institutions when critical data is locked in physical notebooks or scattered spreadsheets.',
      solution: 'IqraHub delivers instant executive dashboards: monitor daily attendance across all halaqahs, review fee collection targets, inspect student progress curves, and export board reports.',
      features: [
        'Executive KPI dashboard with live attendance metrics',
        'Financial collection pacing vs. monthly institutional budget',
        'Staff teaching logs and halaqah productivity audits',
        'Automated report generation for board meetings and donors',
        'Institutional data sovereignty and backup security',
      ],
      quote: {
        text: "I can open my tablet anytime and know exactly what is happening in all 24 classrooms across our madrasa in seconds.",
        author: "Sheikh Ahmed Hassan",
        role: "Chairman of the Board, Al-Noor Educational Trust",
      },
    },
    {
      id: 'teachers-parents',
      title: 'Teachers & Parents',
      badge: 'Everyday Champions',
      icon: Heart,
      lead: 'Fostering a supportive partnership between home and the sacred halaqah.',
      challenge: 'Ustadhs lose valuable teaching time to administrative paperwork, while parents are left in the dark about their child’s daily Qur’an recitation.',
      solution: 'Ustadhs log lessons in under 15 seconds. Parents receive immediate mobile updates with positive encouragement, teacher notes, and clear home revision tasks.',
      features: [
        '15-second lesson recording designed for quick classroom flow',
        'Direct feedback loop on Tajweed and pronunciation improvement',
        'Home revision guidelines automatically shared with parents',
        'Transparent student fee balance checks and payment confirmation',
        'Direct messaging and important institutional announcements',
      ],
      quote: {
        text: "I love seeing the notification after class telling me my daughter completed Surah Al-Mulk with an 'Excellent' rating. It brings our family immense joy.",
        author: "Amina Dahir",
        role: "Madrasa Parent",
      },
    },
  ];

  const currentSolution = solutions.find((s) => s.id === activeTab) || solutions[0];
  const currentAudience = stakeholderExperiences.find((item) => item.id === activeAudienceId) || stakeholderExperiences[0];
  const CurrentAudienceIcon = currentAudience.icon;

  return (
    <WebsiteLayout>
      <SEO
        title="Solutions for Islamic Institutions"
        description="Discover how IqraHub serves Qur'an schools, traditional Madrasas, Islamic community centers, K-12 Islamic academies, administrators, Ustadhs, and parents."
      />

      <section className="iqra-page-hero iqra-page-hero--solutions relative overflow-hidden">
        <PageBrandTreatment variant="solutions" />
        <div className="iqra-container iqra-page-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow"><span className="iqra-hero-eyebrow-mark" />For every part of the learning community</span>
            <h1>One shared purpose.<span>Different needs, understood.</span></h1>
            <p>
              IqraHub supports the people who guide, teach, learn, and encourage—without losing sight of the institution they share.
            </p>
          </div>
        </div>
      </section>

      <section className="iqra-stakeholder-section">
        <div className="iqra-container">
          <div className="iqra-section-heading-row">
            <div>
              <span className="iqra-section-kicker">Designed around people</span>
              <h2>Every role has a <span>clearer next step.</span></h2>
            </div>
            <p>Choose a perspective to see how the platform supports the work and care that happen every day.</p>
          </div>

          <div className="iqra-stakeholder-tabs" role="tablist" aria-label="Choose a community role">
            {stakeholderExperiences.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                role="tab"
                id={id}
                aria-selected={activeAudienceId === id}
                aria-controls="iqra-stakeholder-panel"
                className={`iqra-stakeholder-tab${activeAudienceId === id ? ' is-active' : ''}`}
                key={id}
                onClick={() => setActiveAudienceId(id)}
              >
                <Icon size={17} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className={`iqra-stakeholder-panel iqra-stakeholder-panel--${currentAudience.id}`} id="iqra-stakeholder-panel" role="tabpanel" aria-labelledby={currentAudience.id}>
            <div className="iqra-stakeholder-copy">
              <span className="iqra-editorial-index">{currentAudience.eyebrow}</span>
              <h3>{currentAudience.title}</h3>
              <p>{currentAudience.detail}</p>
              <ul>
                {currentAudience.capabilities.map((capability) => (
                  <li key={capability}><CheckCircle2 size={16} />{capability}</li>
                ))}
              </ul>
              <Link to="/request-demo" className="iqra-inline-link">
                See how it works <ArrowRight size={15} />
              </Link>
            </div>
            <div className="iqra-stakeholder-art" aria-hidden="true">
              <div className="iqra-stakeholder-art-pattern" />
              <span className="iqra-stakeholder-art-kicker">IQRAHUB / {currentAudience.id.toUpperCase()}</span>
              <div className="iqra-stakeholder-board">
                <div className="iqra-stakeholder-board-heading">
                  <span className="iqra-stakeholder-board-icon"><CurrentAudienceIcon size={19} /></span>
                  <span>{currentAudience.label}<strong>Learning workspace</strong></span>
                  <span className="iqra-board-live">ACTIVE</span>
                </div>
                {currentAudience.capabilities.map((capability, index) => (
                  <div className="iqra-stakeholder-board-row" key={capability}>
                    <span>0{index + 1}</span>
                    <strong>{capability}</strong>
                    <CheckCircle2 size={15} />
                  </div>
                ))}
              </div>
              <span className="iqra-stakeholder-art-caption">One calm place to see what matters.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="iqra-models-section iqra-pattern-surface" id="institution-models">
        <div className="iqra-container">
          <header className="iqra-models-heading">
            <span className="iqra-section-kicker">Fits the way you teach</span>
            <h2>Grounded in your <span>institution’s rhythm.</span></h2>
            <p>Explore a learning model to see how IqraHub fits the way your program works.</p>
          </header>

          <div className="iqra-model-tabs" role="tablist" aria-label="Choose an institution model">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              const isActive = activeTab === solution.id;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="iqra-model-panel"
                  key={solution.id}
                  onClick={() => setActiveTab(solution.id)}
                  className={`iqra-model-tab${isActive ? ' is-active' : ''}`}
                >
                  <Icon size={16} />
                  {solution.title}
                </button>
              );
            })}
          </div>

          <div className="iqra-model-panel" id="iqra-model-panel" role="tabpanel">
            <div className="iqra-model-story">
              <span className="iqra-editorial-index">{currentSolution.badge}</span>
              <h3>{currentSolution.title}</h3>
              <p className="iqra-model-lead">{currentSolution.lead}</p>
              <div className="iqra-model-contrast">
                <div>
                  <span>THE CHALLENGE</span>
                  <p>{currentSolution.challenge}</p>
                </div>
                <div>
                  <span>THE IQRAHUB APPROACH</span>
                  <p>{currentSolution.solution}</p>
                </div>
              </div>
              <h4>Capabilities for this community</h4>
              <ul className="iqra-model-feature-list">
                {currentSolution.features.map((feature) => (
                  <li key={feature}><CheckCircle2 size={15} />{feature}</li>
                ))}
              </ul>
              <div className="iqra-model-actions">
                <Link to="/request-demo" className="iqra-btn iqra-btn-primary">
                  <Calendar size={15} /> Request a demo
                </Link>
                <Link to="/features" className="iqra-inline-link">Explore all features <ArrowRight size={15} /></Link>
              </div>
            </div>

            <aside className="iqra-model-aside">
              <div className="iqra-model-pullquote">
                <span className="iqra-section-kicker">A clearer way forward</span>
                <blockquote>{currentSolution.quote.text}</blockquote>
                <div className="iqra-model-attribution">
                  <strong>{currentSolution.quote.author}</strong>
                  <span>{currentSolution.quote.role}</span>
                </div>
              </div>
              <dl className="iqra-model-facts">
                <div><dt>Setup time</dt><dd>Under 24 hours</dd></div>
                <div><dt>Works on</dt><dd>Web, tablets, phones</dd></div>
                <div><dt>Getting started</dt><dd>Onboarding assistance</dd></div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
