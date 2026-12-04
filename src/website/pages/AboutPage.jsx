import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Award, BookOpen, 
  CheckCircle2, ArrowRight, Globe, 
  Compass, Lightbulb, Lock 
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

export default function AboutPage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-about-reveal]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      name: 'Integrity (Amanah)',
      icon: Shield,
      description: 'We treat student records, family information, and Qur’anic learning data with the utmost Islamic trustworthiness and ethical standards.',
    },
    {
      name: 'Simplicity',
      icon: Compass,
      description: 'Technology should serve education, not complicate it. Every button and screen is designed to be effortless for Ustadhs and parents of all technical levels.',
    },
    {
      name: 'Security',
      icon: Lock,
      description: 'Institutional data privacy and encryption are paramount. We never sell, advertise against, or expose student or family data.',
    },
    {
      name: 'Innovation',
      icon: Lightbulb,
      description: 'Blending centuries-old Islamic educational pedagogy with modern cloud architecture, intuitive mobile UI, and intelligent predictive insights.',
    },
    {
      name: 'Excellence (Ihsan)',
      icon: Award,
      description: 'Striving for perfection in our craft. Our software is designed to reflect the dignity and honor of the Holy Qur’an and Islamic scholarship.',
    },
    {
      name: 'Accessibility',
      icon: Globe,
      description: 'Ensuring world-class madrasa tools are affordable and accessible to institutions everywhere—from bustling capital cities to remote communities.',
    },
    {
      name: 'Education First',
      icon: BookOpen,
      description: 'Every feature is guided by pedagogical outcomes: helping students memorize with understanding, retain with fluency, and graduate with noble character.',
    },
  ];

  return (
    <WebsiteLayout>
      <SEO
        title="About IqraHub – Our Mission & Values"
        description="Learn about IqraHub's founding story, mission, and core values: Integrity, Simplicity, Security, Innovation, Excellence, Accessibility, and Education First."
      />

      <section className="iqra-page-hero iqra-page-hero--about relative overflow-hidden">
        <PageBrandTreatment variant="about" />
        <div className="iqra-container iqra-page-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow"><span className="iqra-hero-eyebrow-mark" />Our purpose, made practical</span>
            <h1>Technology in service of <span>Qur’an education.</span></h1>
            <p>
              IqraHub exists to help Islamic educational institutions care for learning with the clarity, dignity, and thoughtfulness it deserves.
            </p>
          </div>
        </div>
      </section>

      <section className="iqra-story-section iqra-pattern-surface">
        <div className="iqra-container iqra-story-layout">
          <div className="iqra-story-heading iqra-about-reveal" data-about-reveal>
            <span className="iqra-section-kicker">The story behind IqraHub</span>
            <h2>Honoring a timeless tradition with tools for today.</h2>
            <span className="iqra-story-rule" />
          </div>
          <div className="iqra-story-copy iqra-about-reveal" data-about-reveal>
            <p className="iqra-story-lead">
              For generations, madrasas and Tahfeez institutions have preserved Qur’anic learning through dedication, devotion, and the close relationship between teacher and student.
            </p>
            <p>
              As institutions grow across classes and halaqahs, handwritten records and disconnected processes can make it harder to follow progress, coordinate attendance, manage payments, and keep families informed.
            </p>
            <p>
              IqraHub was created to meet that need. Designed alongside experienced madrasa leaders and Huffaz, the platform supports traditional Qur’anic pedagogy with modern, dependable tools for the whole learning community.
            </p>
          </div>
        </div>
      </section>

      <section className="iqra-purpose-section">
        <div className="iqra-container iqra-purpose-layout">
          <div className="iqra-purpose-heading iqra-about-reveal" data-about-reveal>
            <span className="iqra-section-kicker">What guides the work</span>
            <h2>Useful technology begins with a clear intention.</h2>
            <p>Our purpose is not to change the heart of madrasa education. It is to give the people who carry it better support.</p>
          </div>
          <div className="iqra-purpose-statements">
            <article className="iqra-about-reveal" data-about-reveal style={{ transitionDelay: '80ms' }}>
              <span>01 / MISSION</span>
              <p>To elevate the standard of Islamic education management worldwide through intelligent, dignified, and accessible technology.</p>
            </article>
            <article className="iqra-about-reveal" data-about-reveal style={{ transitionDelay: '160ms' }}>
              <span>02 / VISION</span>
              <p>To become the trusted operating system for every madrasa and Qur’an school globally, connecting teachers, students, and parents seamlessly.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="iqra-values-section iqra-pattern-surface" id="values">
        <div className="iqra-container">
          <header className="iqra-values-heading iqra-about-reveal" data-about-reveal>
            <span className="iqra-section-kicker">Guiding principles</span>
            <h2>Values behind every decision.</h2>
            <p>Our platform is grounded in values that honor our faith, our users, and the trust of educating the next generation.</p>
          </header>
          <div className="iqra-values-list">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <article
                  className="iqra-value-row iqra-about-reveal"
                  data-about-reveal
                  key={value.name}
                  style={{ transitionDelay: `${index * 65}ms` }}
                >
                  <span className="iqra-editorial-index">0{index + 1}</span>
                  <span className="iqra-value-icon"><Icon size={19} /></span>
                  <h3>{value.name}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="iqra-why-section">
        <div className="iqra-container iqra-why-layout">
          <div className="iqra-why-heading iqra-about-reveal" data-about-reveal>
            <span className="iqra-section-kicker">Why purpose-built matters</span>
            <h2>Generic systems miss the rhythm of Qur’anic learning.</h2>
            <p>Hifz, revision, attendance, family partnership, and institutional care deserve to work together.</p>
          </div>
          <div className="iqra-why-list">
            {[
              ['Qur’anic pedagogy', 'Track Sabaq, Sabqi, Muraja’ah, Ayahs, Surahs, Juz, and Tajweed in their proper learning context.'],
              ['Teacher time', 'Keep lesson recording and class workflows clear, so teachers can focus on students.'],
              ['Family partnership', 'Bring milestones, attendance, and teacher feedback closer to parents.'],
              ['Institutional trust', 'Support responsible management of student records, fees, classes, and reports.'],
            ].map(([title, detail], index) => (
              <article
                className="iqra-about-reveal"
                data-about-reveal
                key={title}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span>0{index + 1}</span>
                <div><h3><CheckCircle2 size={16} />{title}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="iqra-impact-section" id="impact">
        <div className="iqra-container iqra-impact-inner">
          <div className="iqra-about-reveal" data-about-reveal>
            <span className="iqra-section-kicker">Educational impact</span>
            <h2>Help the people behind every lesson do their best work.</h2>
          </div>
          <div className="iqra-about-reveal" data-about-reveal style={{ transitionDelay: '100ms' }}>
            <p>
              Across Somalia, the wider Horn of Africa, and the global Muslim diaspora, IqraHub supports institutions as they nurture confident Huffaz and a deeper understanding of Islam.
            </p>
            <div className="iqra-impact-actions">
              <Link to="/request-demo" className="iqra-btn iqra-btn-primary">Partner with IqraHub <ArrowRight size={15} /></Link>
              <Link to="/contact" className="iqra-inline-link">Talk with our team <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
