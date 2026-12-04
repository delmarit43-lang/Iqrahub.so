import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import WebsiteLayout from '../components/WebsiteLayout';
import SEO from '../components/SEO';

export default function PrivacyPolicyPage() {
  return (
    <WebsiteLayout>
      <SEO 
        title="Privacy Policy"
        description="IqraHub Privacy Policy. How we protect and safeguard institutional, student, and family data in accordance with strict ethical and legal privacy standards."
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
              Privacy Policy
            </h1>
            <p className="text-xs text-[#64748B]">
              Effective Date: 1 January 2026 · Last Updated: 20 September 2026 · Domain: Iqrahub.so
            </p>
          </div>

          {/* Policy Content */}
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-[#E2E8F0] shadow-sm text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">1. Introduction &amp; Commitment to Amanah</h2>
              <p>
                At IqraHub ("we", "our", or "the Platform"), accessible via <strong className="text-[#0F172A]">Iqrahub.so</strong>, we recognize the sacred trust (<em>Amanah</em>) bestowed upon us by Madrasas, Qur'an schools, Ustadhs, parents, and students. We are committed to protecting the privacy and personal data of every institution and individual using our services.
              </p>
              <p>
                This Privacy Policy explains what information we collect, how it is used, how it is safeguarded, and the rights institutions and guardians hold regarding their educational records.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">2. Information We Collect</h2>
              <p>We only collect information necessary to operate, improve, and secure our madrasa management software:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li><strong className="text-[#0F172A]">Institutional Data:</strong> Madrasa name, physical address, city, contact phone numbers, administrator email addresses, and class structures.</li>
                <li><strong className="text-[#0F172A]">Student Educational Records:</strong> Student full name, student ID, enrolled halaqah/class, teacher assignment, daily Qur'anic progress (Surah, Ayah, Juz), attendance logs, and exam marks.</li>
                <li><strong className="text-[#0F172A]">Guardian Information:</strong> Parent full name, relationship to student, verified phone number/WhatsApp handle, and email address for progress notifications.</li>
                <li><strong className="text-[#0F172A]">Financial Ledgers:</strong> Tuition fee billing amounts, payment timestamps, partial payment records, and digital invoice receipt numbers.</li>
                <li><strong className="text-[#0F172A]">System Logs:</strong> IP address, browser type, device information, and session timestamps used exclusively for account security and fraud prevention.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">3. How We Use Collected Information</h2>
              <p>The information collected is used strictly for legitimate educational and institutional operational purposes, including:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li>Facilitating daily roll call and Qur'an memorization tracking for teachers.</li>
                <li>Delivering timely progress reports, evaluation feedback, and absence notices to parents.</li>
                <li>Generating administrative, academic, and financial reports for madrasa leadership.</li>
                <li>Powering predictive AI insights for memorization velocity and Muraja'ah retention.</li>
                <li>Maintaining platform security, user authentication, and system uptime.</li>
              </ul>
              <p className="font-semibold text-teal-800 bg-[#F0FDFA] p-3 rounded-lg border border-[#CCFBF1] text-xs">
                Strict Rule: We never sell, rent, monetize, or disclose student or family personal data to third-party advertisers, data brokers, or commercial marketing firms under any circumstance.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">4. Children's Data &amp; Parental Rights</h2>
              <p>
                Many students utilizing IqraHub are minors under the age of 18. All student data entered into the platform is provided under the authorization and direction of the participating Madrasa and with parent/guardian consent.
              </p>
              <p>
                Parents and legal guardians have the right at any time to inspect their child’s educational records, request corrections to inaccurate information, or request deletion of data through their enrolled madrasa's administrator.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">5. Data Security &amp; Storage</h2>
              <p>
                We implement industry-leading technical and organizational safeguards:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                <li>All data transmitted between your device and IqraHub is protected with TLS 1.3 / HTTPS encryption.</li>
                <li>Database records are stored in secure cloud environments with encrypted at-rest storage and daily automated backups.</li>
                <li>Role-based access controls ensure teachers can only access students enrolled in their assigned halaqahs.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">6. Contact Our Privacy Officer</h2>
              <p>
                If you have questions, feedback, or data privacy requests, please contact our dedicated Data Protection Officer:
              </p>
              <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1 text-xs">
                <p><strong className="text-[#0F172A]">Email:</strong> privacy@iqrahub.so | Delmarit43@gmail.com</p>
                <p><strong className="text-[#0F172A]">Organization:</strong> IqraHub Technologies Ltd</p>
                <p><strong className="text-[#0F172A]">Address:</strong> Hargeisa, Somaliland</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
