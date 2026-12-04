import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';

export default function TermsPage() {
  return (
    <WebsiteLayout>
      <SEO 
        title="Terms and Conditions"
        description="IqraHub Terms of Service. Review the conditions, acceptable use guidelines, and subscription policies governing our madrasa platform."
      />

      <section className="py-14 sm:py-18 relative bg-[#F8FAFC]">
        <div className="iqra-container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 pb-6 border-b border-[#E2E8F0]">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-[#0D9488] hover:text-[#0F766E] font-bold mb-3">
              <ArrowLeft size={13} />
              <span>Back to IqraHub Home</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight mb-2">
              Terms and Conditions
            </h1>
            <p className="text-xs text-[#64748B]">
              Effective Date: 1 January 2026 · Last Updated: 20 September 2026 · Domain: Iqrahub.so
            </p>
          </div>

          {/* Terms Content */}
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-[#E2E8F0] shadow-sm text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">1. Agreement to Terms</h2>
              <p>
                By accessing, registering for, or using the IqraHub platform ("IqraHub", "we", "our", or "the Service"), located at <strong className="text-[#0F172A]">Iqrahub.so</strong>, you ("User", "Customer", or "Institution") agree to be bound by these Terms and Conditions. If you do not agree to these terms, you must discontinue using our services immediately.
              </p>
              <p>
                If you are entering into this agreement on behalf of a Madrasa, school, mosque, or educational organization, you represent that you have the administrative authority to bind that entity to these Terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">2. Description of the Service</h2>
              <p>
                IqraHub is a specialized Software-as-a-Service (SaaS) platform built for Islamic educational institutions, Madrasas, and Qur'an schools. The Service provides digital modules for student and teacher records, Qur'an memorization and revision tracking, attendance roll call, examinations, parent communication, and fee ledgers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">3. User Accounts &amp; Security</h2>
              <p>
                To access administrative and teaching workspaces, users must maintain valid credentials:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li>You are responsible for maintaining the confidentiality of your login passwords.</li>
                <li>You must immediately notify IqraHub if you suspect unauthorized access to your account.</li>
                <li>Administrators are responsible for properly assigning roles (Admin, Teacher, Parent, Student) and revoking access for departing staff.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">4. Acceptable Use Policy</h2>
              <p>
                You agree to use IqraHub solely for lawful educational, administrative, and religious learning purposes. You agree NOT to:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li>Upload fraudulent, defamatory, or unlawful content to the platform.</li>
                <li>Attempt to probe, reverse-engineer, exploit vulnerabilities, or breach security measures.</li>
                <li>Scrape, duplicate, or redistribute IqraHub proprietary software code or design assets.</li>
                <li>Use the service to transmit unsolicited commercial spam or unauthorized mass messaging.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">5. Intellectual Property Rights</h2>
              <p>
                The IqraHub name, logo, software code, UI designs, graphics, and algorithms remain the exclusive intellectual property of IqraHub Technologies Ltd.
              </p>
              <p>
                <strong className="text-[#0F172A]">Customer Data Ownership:</strong> All student records, attendance files, test scores, and notes uploaded by an institution remain the exclusive property of the institution. IqraHub claims no ownership rights over your student records.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">6. Service Availability &amp; Support</h2>
              <p>
                We strive for 99.9% uptime. While we conduct continuous monitoring and automated backups, IqraHub cannot guarantee uninterrupted service resulting from external ISP outages, force majeure events, or scheduled maintenance windows announced in advance.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by applicable law, IqraHub and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use or inability to use the platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">8. Amendments to Terms &amp; Governing Law</h2>
              <p>
                We reserve the right to modify these terms as our software expands. Material updates will be communicated through the administrator dashboard or via email. Continued use of the platform following updates constitutes acceptance of the modified Terms.
              </p>
              <p>
                For questions regarding these Terms, contact our legal counsel at <strong className="text-[#0F172A]">legal@iqrahub.so</strong>.
              </p>
            </section>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
