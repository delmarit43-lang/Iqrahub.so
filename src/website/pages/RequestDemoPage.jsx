import { useState } from 'react';
import { 
  Calendar, CheckCircle2, ShieldCheck 
} from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';

export default function RequestDemoPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    institutionName: '',
    email: '',
    phone: '',
    institutionType: 'Qur’an & Tahfeez School',
    studentCount: '100–300 Students',
    preferredDate: '',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.institutionName.trim()) errs.institutionName = 'Institution name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    }
    if (!formData.preferredDate) {
      errs.preferredDate = 'Please select a preferred demo date';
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
        title="Schedule a Live Product Demo"
        description="Request a personalized live walkthrough of IqraHub. See how our Qur'an memorization tracking, attendance, and fee management work in real time."
      />

      {/* Hero */}
      <section className="py-14 sm:py-20 relative bg-[#F8FAFC]">
        <div className="iqra-container text-center max-w-3xl mx-auto">
          <span className="iqra-badge iqra-badge-gold mb-3">Interactive Walkthrough</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] tracking-tight leading-tight mb-4">
            See IqraHub in Action with an{' '}
            <span className="text-[#0D9488]">Islamic Tech Specialist.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Schedule a personalized 30-minute demonstration tailored specifically to your madrasa's current enrollment, halaqah structures, and academic goals.
          </p>
        </div>
      </section>

      {/* Demo Form & Value Props */}
      <section className="pb-20 lg:pb-24 relative bg-[#F8FAFC]">
        <div className="iqra-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column - Matching Dashboard Form Style */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[#0D9488] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">Demo Scheduled Successfully</h3>
                  <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Alhamdulillah! We have booked your demo request for <strong className="text-[#0F172A]">{formData.institutionName}</strong> on <strong className="text-[#0D9488]">{formData.preferredDate}</strong>. A calendar invite and meeting link have been prepared for <span className="text-[#0F172A] font-semibold">{formData.email}</span>.
                  </p>
                  
                  <div className="pt-4 border-t border-[#EDF1F5] max-w-sm mx-auto text-left text-xs text-slate-600 space-y-1.5">
                    <strong className="text-[#0F172A] block mb-1">What will happen next:</strong>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-[#0D9488]" />
                      <span>An advisor will confirm your preferred timing via WhatsApp/Email.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-[#0D9488]" />
                      <span>We will prepare a customized sandbox with sample student data.</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        institutionName: '',
                        email: '',
                        phone: '',
                        institutionType: 'Qur’an & Tahfeez School',
                        studentCount: '100–300 Students',
                        preferredDate: '',
                        additionalMessage: '',
                      });
                    }}
                    className="iqra-btn iqra-btn-secondary !mt-5"
                  >
                    <span>Schedule Another Demo</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-5 pb-3 border-b border-[#EDF1F5]">
                    <h2 className="text-lg font-bold text-[#0F172A] mb-0.5">Request Your Demo</h2>
                    <p className="text-xs text-[#64748B]">Complete the form below and we will prepare a personalized session.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Full Name */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">
                        Full Name <span className="text-teal-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Sheikh Abdirashid Ali"
                        className={`iqra-form-input ${errors.fullName ? '!border-red-500' : ''}`}
                      />
                      {errors.fullName && <span className="iqra-form-error">{errors.fullName}</span>}
                    </div>

                    {/* Institution Name */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">
                        Institution Name <span className="text-teal-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="institutionName"
                        value={formData.institutionName}
                        onChange={handleChange}
                        placeholder="e.g. Al-Furqan Tahfeez Academy"
                        className={`iqra-form-input ${errors.institutionName ? '!border-red-500' : ''}`}
                      />
                      {errors.institutionName && <span className="iqra-form-error">{errors.institutionName}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Email Address */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">
                        Email Address <span className="text-teal-600">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. principal@alfurqan.so"
                        className={`iqra-form-input ${errors.email ? '!border-red-500' : ''}`}
                      />
                      {errors.email && <span className="iqra-form-error">{errors.email}</span>}
                    </div>

                    {/* Phone Number */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">
                        Phone / WhatsApp <span className="text-teal-600">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +252 61 552 1184"
                        className={`iqra-form-input ${errors.phone ? '!border-red-500' : ''}`}
                      />
                      {errors.phone && <span className="iqra-form-error">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Institution Type */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">Institution Type</label>
                      <select
                        name="institutionType"
                        value={formData.institutionType}
                        onChange={handleChange}
                        className="iqra-form-select"
                      >
                        <option>Qur’an &amp; Tahfeez School</option>
                        <option>Traditional Madrasa</option>
                        <option>Full-Time Islamic School (K-12)</option>
                        <option>Islamic Community Center</option>
                        <option>Independent Halaqah / Tutor</option>
                        <option>Other Educational Network</option>
                      </select>
                    </div>

                    {/* Number of Students */}
                    <div className="iqra-form-group">
                      <label className="iqra-form-label">Number of Students</label>
                      <select
                        name="studentCount"
                        value={formData.studentCount}
                        onChange={handleChange}
                        className="iqra-form-select"
                      >
                        <option>Under 100 Students</option>
                        <option>100–300 Students</option>
                        <option>300–800 Students</option>
                        <option>800+ Students</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Demo Date */}
                  <div className="iqra-form-group">
                    <label className="iqra-form-label">
                      Preferred Demo Date <span className="text-teal-600">*</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className={`iqra-form-input ${errors.preferredDate ? '!border-red-500' : ''}`}
                    />
                    {errors.preferredDate && <span className="iqra-form-error">{errors.preferredDate}</span>}
                  </div>

                  {/* Additional Message */}
                  <div className="iqra-form-group">
                    <label className="iqra-form-label">Additional Notes or Questions</label>
                    <textarea
                      name="additionalMessage"
                      rows={3}
                      value={formData.additionalMessage}
                      onChange={handleChange}
                      placeholder="Let us know what specific areas you would like to see (e.g. fee invoicing, Muraja'ah tracking)..."
                      className="iqra-form-textarea"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="iqra-btn iqra-btn-primary w-full !mt-2"
                  >
                    {isSubmitting ? (
                      <span>Scheduling demo...</span>
                    ) : (
                      <>
                        <Calendar size={15} />
                        <span>Confirm Demo Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* What to Expect Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm space-y-4">
                <span className="iqra-badge iqra-badge-gold">What to Expect</span>
                <h3 className="text-base font-bold text-[#0F172A]">In Your 30-Minute Walkthrough:</h3>

                <ul className="space-y-3 text-xs text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#CCFBF1] font-bold text-xs">
                      1
                    </div>
                    <div>
                      <strong className="text-[#0F172A] block mb-0.5">Live Tahfeez Pedagogy Demo</strong>
                      <p className="text-[11px] text-slate-500">See how an Ustadh logs Sabaq, Sabqi, and Muraja'ah in seconds during a real halaqah.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#CCFBF1] font-bold text-xs">
                      2
                    </div>
                    <div>
                      <strong className="text-[#0F172A] block mb-0.5">Parent Portal &amp; Communication</strong>
                      <p className="text-[11px] text-slate-500">Experience the mobile interface your parents will use to celebrate their child's completed Ayahs.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#CCFBF1] font-bold text-xs">
                      3
                    </div>
                    <div>
                      <strong className="text-[#0F172A] block mb-0.5">Administrative &amp; Financial Automation</strong>
                      <p className="text-[11px] text-slate-500">Discover how automated fee ledgers and one-click reports eliminate administrative headaches.</p>
                    </div>
                  </li>
                </ul>

                <div className="pt-3 border-t border-[#EDF1F5] text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 text-[#0D9488] font-bold mb-1">
                    <ShieldCheck size={15} />
                    <span>Zero pressure, no technical setup required</span>
                  </div>
                  <p className="text-[11px]">Our advisor will answer all questions regarding pricing, migration, and staff training.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
