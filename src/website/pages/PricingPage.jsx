import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X, Sparkles, ChevronDown } from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

export default function PricingPage() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      id: 'trial',
      name: 'Free Trial',
      badge: '14 Days Full Access',
      description: 'Experience IqraHub with zero commitment. Perfect for evaluating features with your staff.',
      priceMonthly: 0,
      priceAnnual: 0,
      period: '14-Day Trial',
      studentLimit: 'Up to 50 Students',
      features: [
        'Up to 50 active students',
        '2 teacher accounts',
        'Full Qur’an progress tracking',
        'Smart attendance roll call',
        'Parent portal preview',
        'Email customer support',
      ],
      notIncluded: [
        'AI predictive learning insights',
        'Fee and payment invoicing',
        'Custom madrasa branding',
        'Dedicated onboarding manager',
      ],
      ctaText: 'Start 14-Day Free Trial',
      ctaLink: '/request-demo',
      isPopular: false,
    },
    {
      id: 'basic',
      name: 'Basic Plan',
      badge: 'Small Madrasas',
      description: 'Ideal for local neighbourhood madrasas, weekend halaqahs, and independent Qur’an tutors.',
      priceMonthly: 29,
      priceAnnual: 24,
      period: 'per month',
      studentLimit: 'Up to 100 Students',
      features: [
        'Up to 100 active students',
        'Up to 6 teacher accounts',
        'Unlimited Qur’an & Tajweed tracking',
        'Daily attendance management',
        'Basic parent communication portal',
        'Exam results and grading',
        'Standard email & chat support',
      ],
      notIncluded: [
        'AI predictive learning insights',
        'Automated tuition fee collection',
        'Multi-campus management',
        'Custom domain setup',
      ],
      ctaText: 'Get Started with Basic',
      ctaLink: '/request-demo',
      isPopular: false,
    },
    {
      id: 'professional',
      name: 'Professional Plan',
      badge: 'Most Popular',
      description: 'The standard for growing madrasas and full-time Tahfeez academies seeking total digital automation.',
      priceMonthly: 79,
      priceAnnual: 64,
      period: 'per month',
      studentLimit: 'Up to 500 Students',
      features: [
        'Up to 500 active students',
        'Unlimited teacher accounts',
        'Complete Qur’an Sabaq & Muraja’ah suite',
        'Automated tuition invoicing & fee ledger',
        'Full parent mobile portal & announcements',
        'Memorization velocity insights',
        'Comprehensive executive reporting',
        'Priority 24/7 WhatsApp & email support',
      ],
      notIncluded: [
        'Multi-institution federation',
        'Custom white-label branding',
      ],
      ctaText: 'Choose Professional',
      ctaLink: '/request-demo',
      isPopular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      badge: 'Large Networks',
      description: 'For large educational networks, multi-branch madrasas, and national Islamic school boards.',
      priceMonthly: 'Custom',
      priceAnnual: 'Custom',
      period: 'tailored pricing',
      studentLimit: 'Unlimited Students',
      features: [
        'Unlimited students & branches',
        'Unlimited teacher & admin roles',
        'All academic & administrative modules',
        'Advanced AI learning insights & predictive pacing',
        'Multi-campus centralized reporting',
        'Custom domain setup',
        'Custom institution branding and logos',
        'Dedicated account manager & staff training',
        'Guaranteed 99.9% uptime SLA',
      ],
      notIncluded: [],
      ctaText: 'Contact Enterprise Sales',
      ctaLink: '/contact',
      isPopular: false,
    },
  ];

  const faqs = [
    {
      q: 'Do I need a credit card to start the Free Trial?',
      a: 'No. You can start your 14-day trial without entering any credit card or payment details. Test all features with your actual staff and decide later.',
    },
    {
      q: 'Can we upgrade or downgrade our student tier as our enrollment changes?',
      a: 'Yes, anytime. As your madrasa grows or enrollment fluctuates between terms, you can instantly adjust your plan from your settings page.',
    },
    {
      q: 'How does IqraHub protect student and family privacy?',
      a: 'We adhere to the highest institutional data security standards. Student data is encrypted in transit and at rest, and we never share or monetize student records with third parties.',
    },
    {
      q: 'Can we import our existing student list from Excel or paper?',
      a: 'Yes! Our support team provides complimentary onboarding assistance. You can share your spreadsheet with our team, and we will format and import your students, teachers, and classes directly.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept standard international credit/debit cards, bank transfers for annual contracts, and local payment options including EVC Plus and mobile money transfers across East Africa and the diaspora.',
    },
  ];

  return (
    <WebsiteLayout>
      <SEO
        title="Transparent Pricing for Every Madrasa"
        description="Choose the right IqraHub plan for your Islamic institution. Free 14-day trial, Basic, Professional, and Enterprise tiers with zero hidden fees."
      />

      <section className="iqra-page-hero iqra-page-hero--pricing relative overflow-hidden">
        <PageBrandTreatment variant="pricing" />
        <div className="iqra-container iqra-page-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow"><span className="iqra-hero-eyebrow-mark" />Straightforward plans for growing institutions</span>
            <h1>Room to grow.<span>Clarity at every step.</span></h1>
            <p>Choose the support and capacity that fit your madrasa today. Move between plans as your community changes.</p>
            <div className="iqra-hero-inline-note">
              <span>14-day free trial</span><i /> No setup fee <i /> Flexible billing
            </div>
          </div>
        </div>
      </section>

      <section className="iqra-pricing-main iqra-pattern-surface">
        <div className="iqra-container">
          <div className="iqra-pricing-heading">
            <div>
              <span className="iqra-section-kicker">Plans & pricing</span>
              <h2>Choose the right starting point.</h2>
            </div>
            <div className="iqra-pricing-toggle" role="group" aria-label="Billing period">
              <button type="button" onClick={() => setAnnualBilling(false)} aria-pressed={!annualBilling} className={!annualBilling ? 'is-selected' : ''}>
                Monthly
              </button>
              <button type="button" onClick={() => setAnnualBilling(true)} aria-pressed={annualBilling} className={annualBilling ? 'is-selected' : ''}>
                Annual <span>Save 20%</span>
              </button>
            </div>
          </div>

          <div className="iqra-pricing-grid">
            {plans.map((plan) => {
              const displayPrice = typeof plan.priceMonthly === 'number'
                ? annualBilling ? plan.priceAnnual : plan.priceMonthly
                : plan.priceMonthly;

              return (
                <article key={plan.id} className={`iqra-plan${plan.isPopular ? ' is-recommended' : ''}`}>
                  <div className="iqra-plan-heading">
                    <span className="iqra-plan-badge">{plan.isPopular && <Sparkles size={13} />}{plan.badge}</span>
                    <h3>{plan.name}</h3>
                    <p>{plan.description}</p>
                  </div>

                  <div className="iqra-plan-price">
                    <div>
                      <strong>{typeof displayPrice === 'number' && displayPrice > 0 ? `$${displayPrice}` : displayPrice === 0 ? 'Free' : displayPrice}</strong>
                      {typeof displayPrice === 'number' && displayPrice > 0 && <span>/{plan.period}</span>}
                    </div>
                    <small>{plan.studentLimit}</small>
                    {annualBilling && typeof displayPrice === 'number' && displayPrice > 0 && (
                      <small className="iqra-plan-billing">Billed annually (${displayPrice * 12}/yr)</small>
                    )}
                  </div>

                  <div className="iqra-plan-inclusions">
                    <span>Included in this plan</span>
                    <ul>
                      {plan.features.map((feature) => (
                        <li key={feature}><Check size={15} />{feature}</li>
                      ))}
                    </ul>
                    {plan.notIncluded.length > 0 && (
                      <details className="iqra-plan-exclusions">
                        <summary><span>Not included</span><ChevronDown size={14} /></summary>
                        <ul>
                          {plan.notIncluded.map((feature) => <li key={feature}><X size={13} />{feature}</li>)}
                        </ul>
                      </details>
                    )}
                  </div>

                  <Link to={plan.ctaLink} className={`iqra-plan-cta${plan.isPopular ? ' is-primary' : ''}`}>
                    {plan.ctaText}<ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="iqra-pricing-promise">
            <span>Not sure which plan is right?</span>
            <p>We’ll help you find the right fit for your students, teachers, and program.</p>
            <Link to="/contact" className="iqra-inline-link">Talk with our team <ArrowRight size={15} /></Link>
          </div>

          <section className="iqra-pricing-faq">
            <div className="iqra-pricing-faq-heading">
              <span className="iqra-section-kicker">Good to know</span>
              <h2>Questions, answered.</h2>
              <p>Need a little more detail? Reach out to Delmarit43@gmail.com.</p>
            </div>
            <div className="iqra-faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <article className={`iqra-faq-item${isOpen ? ' is-open' : ''}`} key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`pricing-faq-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={17} />
                    </button>
                    {isOpen && <p id={`pricing-faq-${idx}`}>{faq.a}</p>}
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </WebsiteLayout>
  );
}
