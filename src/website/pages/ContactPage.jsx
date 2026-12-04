import { useState } from 'react';
import { 
  Mail, Phone, MapPin, CheckCircle2, Send, ArrowRight,
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';
import PageBrandTreatment from '../components/PageBrandTreatment';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    institutionName: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.institutionName.trim()) {
      errs.institutionName = 'Institution name is required';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <WebsiteLayout>
      <SEO 
        title="Contact IqraHub Support & Sales"
        description="Get in touch with the IqraHub team. We are here to answer your questions, assist with onboarding, and provide technical guidance for your madrasa."
      />

      <section className="iqra-page-hero iqra-page-hero--contact relative overflow-hidden">
        <PageBrandTreatment variant="contact" />
        <div className="iqra-container iqra-page-hero-layout relative z-10">
          <div className="iqra-page-hero-copy">
            <span className="iqra-hero-eyebrow"><span className="iqra-hero-eyebrow-mark" />We’re here to help you get started</span>
            <h1>Let’s make room for <span>meaningful learning.</span></h1>
            <p>
              Talk with our team about your madrasa, your learning program, or how IqraHub can support your community.
            </p>
          </div>
        </div>
      </section>

      <section className="iqra-contact-section iqra-pattern-surface">
        <div className="iqra-container">
          <div className="iqra-contact-grid">
            <div className="iqra-contact-form-wrap">
              {submitted ? (
                <div className="iqra-contact-success">
                  <div className="iqra-contact-success-icon">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3>Message sent successfully</h3>
                  <p>
                    JazakAllah Khayr, <strong className="text-[#0F172A]">{formData.fullName}</strong>. We have received your inquiry regarding <span className="text-[#0D9488] font-semibold">{formData.institutionName}</span>. One of our educational advisors will respond to <strong className="text-[#0F172A]">{formData.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        institutionName: '',
                        subject: '',
                        message: '',
                      });
                    }}
                    className="iqra-btn iqra-btn-secondary"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="iqra-contact-form-heading">
                    <span className="iqra-section-kicker">Send a message</span>
                    <h2>Tell us what you’re working on.</h2>
                    <p>Share a little about your institution and we’ll get back to you promptly.</p>
                  </div>

                  <div className="iqra-contact-form-row">
                    {/* Full Name */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label" htmlFor="contact-full-name">
                        Full Name <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Ustadh Abdullahi Hassan"
                        className={`iqra-form-input ${errors.fullName ? '!border-red-500' : ''}`}
                      />
                      {errors.fullName && <span className="iqra-form-error">{errors.fullName}</span>}
                    </div>

                    {/* Email Address */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label" htmlFor="contact-email">
                        Email Address <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. director@madrasa.so"
                        className={`iqra-form-input ${errors.email ? '!border-red-500' : ''}`}
                      />
                      {errors.email && <span className="iqra-form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="iqra-contact-form-row">
                    {/* Institution Name */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label" htmlFor="contact-institution">
                        Institution / Madrasa Name <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="contact-institution"
                        type="text"
                        name="institutionName"
                        value={formData.institutionName}
                        onChange={handleChange}
                        placeholder="e.g. Darul Hikmah Academy"
                        className={`iqra-form-input ${errors.institutionName ? '!border-red-500' : ''}`}
                      />
                      {errors.institutionName && <span className="iqra-form-error">{errors.institutionName}</span>}
                    </div>

                    {/* Subject */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label" htmlFor="contact-subject">
                        Subject <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Onboarding inquiry, Pricing question"
                        className={`iqra-form-input ${errors.subject ? '!border-red-500' : ''}`}
                      />
                      {errors.subject && <span className="iqra-form-error">{errors.subject}</span>}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="iqra-form-group">
                    <label className="iqra-form-label" htmlFor="contact-message">
                      Your Message <span className="text-teal-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your madrasa, your student count, or specific requirements..."
                      className={`iqra-form-textarea ${errors.message ? '!border-red-500' : ''}`}
                    />
                    {errors.message && <span className="iqra-form-error">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="iqra-btn iqra-btn-primary iqra-contact-submit"
                  >
                    {isSubmitting ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <aside className="iqra-contact-details">
              <span className="iqra-section-kicker">Direct contact</span>
              <h2>Reach us your way.</h2>
              <div className="iqra-contact-info-item">
                <h3>
                  <Mail size={16} className="text-[#0D9488]" />
                  Email Support &amp; Inquiries
                </h3>
                <div>
                  <p><strong className="text-[#0F172A]">Email:</strong> <a className="iqra-contact-value-link" href="mailto:Delmarit43@gmail.com">Delmarit43@gmail.com</a></p>
                  <p><strong className="text-[#0F172A]">Official Domain:</strong> Iqrahub.so</p>
                </div>
              </div>

              <div className="iqra-contact-info-item">
                <h3>
                  <Phone size={16} className="text-[#0D9488]" />
                  Phone Support
                </h3>
                <div>
                  <p><strong className="text-[#0F172A]">Phone 1:</strong> <a className="iqra-contact-value-link" href="tel:+252634579898">+252 63 457 9898</a></p>
                  <p><strong className="text-[#0F172A]">Phone 2:</strong> <a className="iqra-contact-value-link" href="tel:+252654579898">+252 65 457 9898</a></p>
                  <p><strong className="text-[#0F172A]">Working Hours:</strong> Saturday – Thursday, 8:00 AM – 6:00 PM (EAT)</p>
                  <p className="text-[11px] text-[#0D9488] font-semibold mt-1">Direct support available for active madrasa admins.</p>
                </div>
              </div>

              <div className="iqra-contact-info-item">
                <h3>
                  <MapPin size={16} className="text-[#0D9488]" />
                  Headquarters
                </h3>
                <div>
                  <p><strong className="text-[#0F172A]">Location:</strong> Hargeisa, Somaliland</p>
                  <p className="text-[11px] text-slate-500">Serving Islamic educational institutions across Somalia, East Africa, and the global Muslim diaspora.</p>
                </div>
              </div>
              <a className="iqra-contact-email-link" href="mailto:Delmarit43@gmail.com">Email us <ArrowRight size={15} /></a>
            </aside>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
