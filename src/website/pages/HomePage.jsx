import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Building2, Calendar, Check, Clock3, Heart,
  MessageCircle, Sparkles, Users,
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

const pathways = [
  {
    icon: BookOpen,
    eyebrow: '01 / Learn',
    title: 'Qur’an learning, understood.',
    detail: 'Keep Hifz, revision, lessons, and evaluations together in one clear learning record.',
    href: '/features#quran',
  },
  {
    icon: Building2,
    eyebrow: '02 / Organize',
    title: 'A calmer day for staff.',
    detail: 'Bring students, classes, attendance, and everyday operations into one workspace.',
    href: '/features#students',
  },
  {
    icon: Heart,
    eyebrow: '03 / Connect',
    title: 'Families stay close.',
    detail: 'Share progress, announcements, and the next step with parents—without the paper trail.',
    href: '/features#parents',
  },
];

export default function HomePage() {
  return (
    <WebsiteLayout>
      <SEO
        title="Modernize Your Madrasa Management with IqraHub"
        description="Manage students, teachers, Qur'an progress, attendance, payments, and parent communication through one intelligent and centralized platform."
      />

      <section className="iqra-page-hero iqra-page-hero--home relative overflow-hidden">
        <PageBrandTreatment variant="home" />
        <div className="iqra-container iqra-home-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow">
              <span className="iqra-hero-eyebrow-mark" />
              A thoughtful platform for Qur’an education
            </span>
            <h1>
              More focus on learning.
              <span>Less friction in the day.</span>
            </h1>
            <p>
              IqraHub brings student care, Qur’an progress, and madrasa operations into one calm, connected workspace.
            </p>
            <div className="iqra-hero-actions">
              <Link to="/request-demo" className="iqra-btn iqra-btn-primary iqra-btn-lg">
                <span>See IqraHub in action</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/features" className="iqra-hero-text-link">
                Explore the platform <ArrowRight size={15} />
              </Link>
            </div>
            <div className="iqra-hero-trustline">
              <span><BookOpen size={15} /> Qur’an-first learning</span>
              <span><Users size={15} /> Connected community</span>
            </div>
          </div>

          <div className="iqra-home-hero-visual" aria-label="IqraHub Qur'an lesson preview">
            <div className="iqra-home-visual-caption">
              <span className="iqra-live-dot" />
              A clearer view of the learning day
            </div>
            <div className="iqra-home-dashboard">
              <div className="iqra-home-dashboard-top">
                <div>
                  <span className="iqra-home-dashboard-kicker">Learning overview</span>
                  <strong>Today at the madrasa</strong>
                </div>
                <span className="iqra-date-chip">DAILY VIEW</span>
              </div>
              <div className="iqra-home-dashboard-body">
                <div className="iqra-dashboard-lesson">
                  <div className="iqra-dashboard-lesson-icon"><BookOpen size={19} /></div>
                  <div>
                    <span className="iqra-preview-label">TODAY’S QUR’AN LESSON</span>
                    <strong>Surah Al-Mulk</strong>
                    <span>Ayahs 1–12 · Juz 29</span>
                  </div>
                  <span className="iqra-complete-mark"><Check size={14} /></span>
                </div>
                <div className="iqra-dashboard-progress">
                  <div className="iqra-dashboard-progress-heading">
                    <span>Learning progress</span>
                    <strong>68%</strong>
                  </div>
                  <div className="iqra-progress-track"><span /></div>
                </div>
                <div className="iqra-dashboard-row">
                  <div>
                    <span className="iqra-preview-label">REVISION</span>
                    <strong><Clock3 size={14} /> Review scheduled</strong>
                  </div>
                  <span className="iqra-dashboard-tag">On track</span>
                </div>
                <div className="iqra-dashboard-footer">
                  <span><MessageCircle size={14} /> Teacher note added</span>
                  <span>Progress shared</span>
                </div>
              </div>
            </div>
            <div className="iqra-home-orbit-note">
              <Sparkles size={15} />
              Built around the rhythm of a halaqah
            </div>
          </div>
        </div>
      </section>

      <section className="iqra-home-pathways iqra-pattern-surface">
        <div className="iqra-container">
          <div className="iqra-section-heading-row">
            <div>
              <span className="iqra-section-kicker">One connected system</span>
              <h2>Made for the work <span>behind every lesson.</span></h2>
            </div>
            <p>Purpose-built for the people who teach, learn, organize, and support Qur’an education.</p>
          </div>
          <div className="iqra-pathway-list">
            {pathways.map(({ icon: Icon, eyebrow, title, detail, href }) => (
              <Link to={href} className="iqra-pathway" key={eyebrow}>
                <span className="iqra-pathway-index">{eyebrow}</span>
                <span className="iqra-pathway-icon"><Icon size={20} /></span>
                <span className="iqra-pathway-copy">
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </span>
                <ArrowRight className="iqra-pathway-arrow" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="iqra-home-quran iqra-pattern-surface">
        <div className="iqra-container iqra-home-quran-layout">
          <div className="iqra-home-quran-copy">
            <span className="iqra-section-kicker">A learning journey, not a checklist</span>
            <h2>Every lesson <span>moves the whole learning journey forward.</span></h2>
            <p>
              Keep new memorization, revision, and teacher feedback connected in one clear view—so each learner, family, and teacher knows what comes next.
            </p>
            <ul className="iqra-quran-benefits">
              <li><Check size={16} /><span><strong>Hifz & daily lessons</strong>Record Surah, Juz, ayah range, and teacher notes.</span></li>
              <li><Check size={16} /><span><strong>Revision that stays visible</strong>Keep review schedules and retention in step.</span></li>
              <li><Check size={16} /><span><strong>Progress shared with care</strong>Give families a clear view of milestones and feedback.</span></li>
            </ul>
            <Link to="/features#quran" className="iqra-btn iqra-btn-primary">
              <span>Explore Qur’an learning tools</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <aside className="iqra-learning-preview" aria-label="Sample Qur'an learning progress preview">
            <div className="iqra-preview-header">
              <div className="iqra-preview-symbol"><BookOpen size={17} /></div>
              <div>
                <span className="iqra-preview-label">LEARNING SNAPSHOT</span>
                <h3>Today’s progress</h3>
              </div>
              <span className="iqra-dashboard-tag">On track</span>
            </div>
            <div className="iqra-preview-progress">
              <div><span>Memorization progress</span><strong>68%</strong></div>
              <div className="iqra-progress-track"><span /></div>
              <span className="iqra-preview-label">SAMPLE LEARNER</span>
            </div>
            <div className="iqra-preview-details">
              <div><span className="iqra-preview-label">TODAY’S LESSON</span><strong>Surah Al-Mulk</strong><span>Ayahs 1–12 · Juz 29</span></div>
              <div><span className="iqra-preview-label">NEXT REVIEW</span><strong>Revision scheduled</strong><span>Teacher-assigned</span></div>
            </div>
            <div className="iqra-preview-note"><Check size={14} /> Lesson recorded with teacher feedback</div>
          </aside>
        </div>
      </section>

      <section className="iqra-home-cta">
        <div className="iqra-container iqra-home-cta-inner">
          <div>
            <span className="iqra-section-kicker">Make room for what matters</span>
            <h2>Give your team more time for teaching and learning.</h2>
            <p>Bring Qur’an learning, daily operations, and family communication into one thoughtful workspace.</p>
          </div>
          <div className="iqra-home-cta-actions">
            <Link to="/request-demo" className="iqra-btn iqra-btn-primary iqra-btn-lg">
              <Calendar size={16} /> Request a demo
            </Link>
            <Link to="/pricing" className="iqra-home-cta-link">Explore plans <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
