import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Users, GraduationCap, Layers, ClipboardCheck, 
  BarChart3, MessageSquare, CreditCard, FileSpreadsheet, 
  Bell, Sparkles, ArrowRight, Star, Calendar, Check
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

export default function FeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Modules', description: 'Everything in one place', count: 12, icon: Layers },
    { id: 'academic', label: "Qur'an & Academics", description: 'Learning & progress', count: 4, icon: BookOpen },
    { id: 'administration', label: 'Madrasa Administration', description: 'School operations', count: 3, icon: GraduationCap },
    { id: 'community', label: 'Parent & Finance', description: 'Families & payments', count: 3, icon: Users },
    { id: 'intelligence', label: 'AI & Analytics', description: 'Smart insights', count: 2, icon: Sparkles },
  ];

  const features = [
    {
      id: 'quran',
      category: 'academic',
      icon: BookOpen,
      title: "Qur'an Progress Tracking",
      badge: 'Core Pedagogy',
      tagline: 'Precision Surah, Ayah, and Juz tracking built specifically for Tahfeez.',
      description: 'Differentiate between new memorization (Sabaq), revision (Muraja’ah), and recitation (Tilawah). Log exact ayah ranges, track memorization retention rates, and automatically identify verses that require extra reinforcement.',
      benefits: [
        'Ayah-by-ayah and Surah-level tracking',
        'Distinct logs for new memorization vs. daily revision',
        'Tajweed rule evaluation indicators',
        'Historical completion pace calculator',
      ],
    },
    {
      id: 'attendance',
      category: 'administration',
      icon: ClipboardCheck,
      title: 'Attendance Management',
      badge: 'Daily Operations',
      tagline: 'One-click roll call with instant parental absence alerts.',
      description: 'Streamline the beginning of every halaqah. Ustadhs take roll call in seconds from any smartphone, tablet, or laptop. System automatically calculates attendance percentages and highlights chronic absences.',
      benefits: [
        'Roll call statuses: Present, Absent, Late, Excused',
        'Optional check-in timestamping and teacher notes',
        'Halaqah-level attendance summaries and benchmarks',
        'Automated parent notifications for unexcused absences',
      ],
    },
    {
      id: 'students',
      category: 'administration',
      icon: Users,
      title: 'Student Management',
      badge: 'Institution Core',
      tagline: 'Complete digital student profiles, health notes, and family records.',
      description: 'Maintain rich, accurate records for every student. Store emergency contacts, previous Qur’anic background, halaqah assignments, family relationships, and official enrollment documentation.',
      benefits: [
        'Unique student identification IDs (e.g., IQH-1001)',
        'Multi-child family linking under one guardian',
        'Status toggling between Active and Inactive',
        'Filterable student directory with instant search',
      ],
    },
    {
      id: 'teachers',
      category: 'administration',
      icon: GraduationCap,
      title: 'Teacher & Staff Management',
      badge: 'Staff Operations',
      tagline: 'Empower your Ustadhs and track teaching assignments effortlessly.',
      description: 'Organize teacher profiles, specializations (Qur’an Memorization, Tajweed, Arabic, Islamic Studies), assigned halaqahs, and daily teaching logs across all departments.',
      benefits: [
        'Teacher schedules and room assignments',
        'Specialization and credential tracking',
        'Class workload and student-to-teacher ratios',
        'Direct communication channels between admin and staff',
      ],
    },
    {
      id: 'classes',
      category: 'academic',
      icon: Layers,
      title: 'Class & Halaqah Management',
      badge: 'Academic Structure',
      tagline: 'Group students by proficiency level, room, and schedule.',
      description: 'Create and configure halaqahs for every learning tier: from foundation Noorani Qaidah through intermediate Juz Amma to full 30-Juz advanced Tahfeez circles.',
      benefits: [
        'Flexible schedules (Morning, Afternoon, Weekend, Evening)',
        'Capacity caps and room assignment tracking',
        'Multi-teacher halaqah collaboration',
        'Easy student graduation and level progression',
      ],
    },
    {
      id: 'evaluations',
      category: 'academic',
      icon: Star,
      title: 'Student Evaluations',
      badge: 'Quality Assurance',
      tagline: 'Detailed qualitative feedback on pronunciation, fluency, and Tajweed.',
      description: 'Equip Ustadhs with qualitative rubrics for evaluating makharij (letter articulation), stopping signs (waqf), rhythm, and confidence. Parents receive actionable notes after every formal evaluation.',
      benefits: [
        'Standardized grading rubrics (Excellent, Very Good, Good, Needs Improvement)',
        'Specific area tags: Tajweed, Fluency, Retention, Voice',
        'Longitudinal evaluation timeline on student profiles',
        'Personalized teacher recommendations for home revision',
      ],
    },
    {
      id: 'exams',
      category: 'academic',
      icon: BarChart3,
      title: 'Examination Management',
      badge: 'Assessment',
      tagline: 'Conduct oral and written examinations with automated grading.',
      description: 'Plan midterm and final assessments across Qur’an, Tajweed, Arabic Reading, and Islamic Studies. Record scores, assign letter grades, and generate formal academic transcripts.',
      benefits: [
        'Oral Tahfeez examination scoring rubrics',
        'Subject filtering: Qur’an, Tajweed, Arabic, Islamic Studies',
        'Official student grade cards and printable certificates',
        'Madrasa-wide score distribution analytics',
      ],
    },
    {
      id: 'parents',
      category: 'community',
      icon: MessageSquare,
      title: 'Parent Communication',
      badge: 'Community Engagement',
      tagline: 'Real-time transparency that builds lifelong trust with families.',
      description: 'Bridge the gap between home and madrasa. Parents access dedicated dashboards showing daily Surah progress, teacher notes, exam dates, and institution announcements.',
      benefits: [
        'Dedicated mobile-friendly Parent Portal',
        'Instant lesson and evaluation summaries',
        'Two-way communication channels with madrasa administration',
        'School-wide broadcast announcements and event notices',
      ],
    },
    {
      id: 'finance',
      category: 'community',
      icon: CreditCard,
      title: 'Fee and Payment Management',
      badge: 'Financial Health',
      tagline: 'Automate tuition collection, track balances, and issue digital receipts.',
      description: 'Eliminate manual paper receipt books and awkward collection disputes. Manage monthly tuition, registration fees, family discounts, and partial payment plans.',
      benefits: [
        'Automated monthly student invoice generation',
        'Transparent ledger: Paid, Partial, Outstanding',
        'Digital payment receipts sent directly to parents',
        'Monthly collection targets and projected cashflow',
      ],
    },
    {
      id: 'reports',
      category: 'intelligence',
      icon: FileSpreadsheet,
      title: 'Reports and Analytics',
      badge: 'Executive Oversight',
      tagline: 'Actionable executive insights for madrasa principals and boards.',
      description: 'Generate high-level institutional reports with one click. Analyze attendance trends, memorization velocity, teacher workloads, and financial reconciliation in real time.',
      benefits: [
        'One-click report generation for classes and halaqahs',
        'Attendance trend analysis over months and academic terms',
        'Qur’anic progress reports ready for board reviews',
        'Exportable summaries for external audits and sponsors',
      ],
    },
    {
      id: 'notifications',
      category: 'community',
      icon: Bell,
      title: 'Notifications & Alerts',
      badge: 'Instant Updates',
      tagline: 'Automated reminders so nobody misses a critical deadline.',
      description: 'Keep everyone informed automatically. System sends timely alerts for upcoming examinations, payment due dates, unexcused student absences, and holiday schedules.',
      benefits: [
        'Instant alerts for parents when lessons are saved',
        'Fee payment reminder notices before due dates',
        'Madrasa-wide emergency announcements',
        'Ustadh schedule reminders and lesson recording prompts',
      ],
    },
    {
      id: 'ai',
      category: 'intelligence',
      icon: Sparkles,
      title: 'Learning Insights',
      badge: 'Progress Insights',
      tagline: 'Predictive memorization pace and intelligent retention warnings.',
      description: 'IqraHub’s machine intelligence analyzes historical recitation frequency to predict when a student will finish their current Juz. It flags verses with higher error probability before students forget them.',
      benefits: [
        'Estimated Hifz completion date forecasting',
        'Predictive revision decay alerts (Muraja’ah reminders)',
        'Personalized student learning velocity benchmarks',
        'Smart recommendations for halaqah groupings',
      ],
    },
  ];

  const visibleFeatures = selectedCategory === 'all' 
    ? features 
    : features.filter(f => f.category === selectedCategory);
  const leadFeatures = visibleFeatures.slice(0, 2);
  const supportingFeatures = visibleFeatures.slice(2);

  return (
    <WebsiteLayout>
      <SEO 
        title="Comprehensive Platform Features"
        description="Explore IqraHub's 12 specialized modules: Qur'an progress tracking, student management, attendance, fee collection, examinations, and AI-powered learning insights."
      />

      <section className="iqra-page-hero iqra-page-hero--features relative overflow-hidden">
        <PageBrandTreatment variant="features" />
        <div className="iqra-container iqra-page-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow"><span className="iqra-hero-eyebrow-mark" />A complete learning and operations toolkit</span>
            <h1>One platform.<span>Every part of the learning day.</span></h1>
            <p>
              From a student’s first lesson to a madrasa-wide report, IqraHub gives your community connected tools built for Qur’an education.
            </p>
            <div className="iqra-feature-filter" role="group" aria-label="Filter features by category">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={selectedCategory === cat.id}
                    aria-label={`${cat.label}, ${cat.count} modules`}
                    className={`iqra-filter-chip${selectedCategory === cat.id ? ' is-selected' : ''}`}
                    data-category={cat.id}
                  >
                    <span className="iqra-filter-chip-top">
                      <span className="iqra-filter-chip-icon"><Icon size={18} aria-hidden="true" /></span>
                      <span className="iqra-filter-chip-count">{cat.count}</span>
                    </span>
                    <span className="iqra-filter-chip-copy">
                      <span className="iqra-filter-chip-title">{cat.label}</span>
                      <span className="iqra-filter-chip-description">{cat.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="iqra-feature-editorial iqra-pattern-surface">
        <div className="iqra-container">
          <header className="iqra-editorial-intro">
            <div className="iqra-editorial-intro-copy">
              <span className="iqra-section-kicker">Explore the platform</span>
              <h2>Purposeful tools for <span className="iqra-editorial-intro-accent">the work that matters.</span></h2>
              <p>Filter by the rhythm of your institution, then explore how each part connects.</p>
            </div>
            <aside className="iqra-editorial-intro-aside" aria-label="Platform overview">
              <span className="iqra-editorial-intro-label">One connected platform</span>
              <div className="iqra-editorial-intro-stat">
                <strong>{String(visibleFeatures.length).padStart(2, '0')}</strong>
                <span>{visibleFeatures.length === 1 ? 'module in this view' : 'modules in this view'}</span>
              </div>
              <div className="iqra-editorial-intro-flow" aria-hidden="true">
                <span>Learn</span><ArrowRight size={14} /><span>Manage</span><ArrowRight size={14} /><span>Grow</span>
              </div>
            </aside>
          </header>

          <div className="iqra-feature-spotlights">
            {leadFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article className={`iqra-feature-spotlight${index % 2 ? ' is-reversed' : ''}`} id={feature.id} key={feature.id}>
                  <div className="iqra-feature-spotlight-copy">
                    <div className="iqra-feature-spotlight-meta">
                      <span className="iqra-feature-spotlight-meta-number">{String(index + 1).padStart(2, '0')}</span>
                      <span className="iqra-feature-spotlight-meta-divider" aria-hidden="true" />
                      <span className="iqra-feature-spotlight-meta-label">{feature.badge}</span>
                    </div>
                    <div className="iqra-feature-spotlight-icon"><Icon size={22} /></div>
                    <h3>{feature.title}</h3>
                    <p className="iqra-feature-lead">{feature.tagline}</p>
                    <p>{feature.description}</p>
                    <ul>
                      {feature.benefits.map((benefit) => (
                        <li key={benefit}><Check size={15} />{benefit}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={`iqra-feature-art iqra-feature-art--${feature.id}`}>
                    <span className="iqra-feature-art-index">IQH / {String(index + 1).padStart(2, '0')}</span>
                    <div className="iqra-feature-art-main">
                      <Icon size={24} />
                      <span>{feature.title}</span>
                    </div>
                    <div className="iqra-feature-art-lines">
                      {feature.benefits.slice(0, 3).map((benefit, lineIndex) => (
                        <div key={benefit}><span>{String(lineIndex + 1).padStart(2, '0')}</span>{benefit}</div>
                      ))}
                    </div>
                    <div className="iqra-feature-art-pattern" />
                  </div>
                </article>
              );
            })}
          </div>

          {supportingFeatures.length > 0 && (
            <div className="iqra-feature-catalog">
              <div className="iqra-feature-catalog-heading">
                <div className="iqra-feature-catalog-heading-copy">
                  <span className="iqra-section-kicker">Also part of the system</span>
                  <h3>Everything else, thoughtfully connected.</h3>
                </div>
                <div className="iqra-feature-catalog-count">
                  <strong>{String(supportingFeatures.length).padStart(2, '0')}</strong>
                  <span>more modules</span>
                </div>
              </div>
              <div className="iqra-feature-catalog-list">
                {supportingFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <article id={feature.id} className="iqra-feature-catalog-row" key={feature.id}>
                      <span className="iqra-editorial-index">{String(index + 3).padStart(2, '0')}</span>
                      <Icon size={19} />
                      <div><h4>{feature.title}</h4><p>{feature.tagline}</p></div>
                      <span className="iqra-feature-catalog-badge">{feature.badge}</span>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          <div className="iqra-feature-cta">
            <div>
              <span className="iqra-section-kicker">See what fits your madrasa</span>
              <h3>Let’s explore a better way to work.</h3>
              <p>Get a walkthrough shaped around your institution’s learning and operations.</p>
            </div>
            <div className="iqra-feature-cta-actions">
              <Link to="/request-demo" className="iqra-btn iqra-btn-primary">
                <Calendar size={15} /> Request a demo
              </Link>
              <Link to="/pricing" className="iqra-inline-link">Compare plans <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
