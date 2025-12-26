import { Header, Footer } from '@/components/layout';
import { siteConfig } from '@/config/site.config';

export const metadata = {
  title: 'Terms of Service | Hamza Overseas Pvt Ltd',
  description: 'Terms of Service for Hamza Overseas Pvt Ltd - Read our terms and conditions for using our international job placement services.',
};

export default function TermsOfService() {
  const { company } = siteConfig;
  
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 font-serif mb-4">Terms of Service</h1>
            <p className="text-neutral-600">Last updated: January 1, 2025</p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Welcome to {company.name}. By accessing or using our website and services, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our services.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                These Terms apply to all visitors, users, and clients who access or use our services. We reserve the right to update these Terms at any time, and your continued use constitutes acceptance of any changes.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">2. Services Description</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                {company.name} provides international job placement and recruitment services, including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Job matching and placement services</li>
                <li>Resume and CV optimization</li>
                <li>Interview preparation and coaching</li>
                <li>Visa assistance and documentation support</li>
                <li>Pre-departure orientation</li>
                <li>Post-landing support services</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">3. Eligibility</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                To use our services, you must:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Be at least 18 years of age</li>
                <li>Have the legal right to work in your home country</li>
                <li>Provide accurate and truthful information</li>
                <li>Have valid travel documents (passport)</li>
                <li>Not have any criminal history that would affect visa eligibility</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">4. User Obligations</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                As a user of our services, you agree to:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Provide accurate, current, and complete information</li>
                <li>Update your information promptly when changes occur</li>
                <li>Maintain the confidentiality of any login credentials</li>
                <li>Not misrepresent your qualifications or experience</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Not use our services for any unlawful purpose</li>
                <li>Respect intellectual property rights</li>
              </ul>
              <p className="text-neutral-700 leading-relaxed">
                <strong>Fraudulent Information:</strong> Providing false or misleading information may result in immediate termination of services without refund and may be reported to relevant authorities.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">5. Service Fees and Payment</h2>
              
              <h3 className="text-xl font-semibold text-neutral-800 mb-3">5.1 Fee Structure</h3>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Our fees vary based on the destination country, job category, and service package selected. All fees will be clearly communicated before any payment is required. Fee components may include:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Registration and assessment fees</li>
                <li>Job placement and processing fees</li>
                <li>Visa assistance fees</li>
                <li>Documentation and attestation charges</li>
                <li>Training and orientation fees</li>
              </ul>

              <h3 className="text-xl font-semibold text-neutral-800 mb-3">5.2 Payment Terms</h3>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>All fees are in Indian Rupees (INR) unless otherwise stated</li>
                <li>Payment schedules will be outlined in your service agreement</li>
                <li>We accept bank transfers, credit/debit cards, and UPI payments</li>
                <li>All payments are subject to applicable taxes (GST)</li>
              </ul>

              <h3 className="text-xl font-semibold text-neutral-800 mb-3">5.3 Third-Party Fees</h3>
              <p className="text-neutral-700 leading-relaxed">
                You are responsible for fees charged by third parties, including embassy/consulate fees, medical examination costs, police clearance certificates, and travel expenses, unless explicitly included in your service package.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">6. No Guarantee of Placement</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                While we make every effort to assist you in finding suitable employment abroad, we cannot guarantee:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Job placement or employment offers</li>
                <li>Visa approval by any government authority</li>
                <li>Specific salary or employment terms</li>
                <li>Employer acceptance of your application</li>
                <li>Timeline for job offers or visa processing</li>
              </ul>
              <p className="text-neutral-700 leading-relaxed">
                Final decisions on visa issuance rest with the respective country's immigration authorities, over which we have no control.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">7. Cancellation by Client</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                You may cancel your application at any time by providing written notice. Refund eligibility depends on the stage of processing. Please refer to our <a href="/refund" className="text-primary-600 hover:underline">Refund Policy</a> for detailed information.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">8. Termination by Company</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We reserve the right to terminate our services if:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>You provide false or fraudulent information</li>
                <li>You fail to make required payments</li>
                <li>You violate these Terms of Service</li>
                <li>Your conduct jeopardizes our relationships with employers or authorities</li>
                <li>Circumstances beyond our control prevent service delivery</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">9. Intellectual Property</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                All content on our website, including text, graphics, logos, images, and software, is the property of {company.name} or our licensors and is protected by copyright and trademark laws.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                You may not reproduce, distribute, modify, or create derivative works from our content without express written permission.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">10. Limitation of Liability</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                To the maximum extent permitted by law, {company.name} shall not be liable for:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Indirect, incidental, special, or consequential damages</li>
                <li>Loss of profits, data, or business opportunities</li>
                <li>Actions or decisions of employers or immigration authorities</li>
                <li>Delays caused by third parties or government agencies</li>
                <li>Events beyond our reasonable control (force majeure)</li>
              </ul>
              <p className="text-neutral-700 leading-relaxed">
                Our total liability shall not exceed the amount of fees paid by you for the services in question.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">11. Indemnification</h2>
              <p className="text-neutral-700 leading-relaxed">
                You agree to indemnify and hold harmless {company.name}, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our services, your violation of these Terms, or your violation of any rights of a third party.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">12. Dispute Resolution</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Any disputes arising from these Terms or our services shall be:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>First attempted to be resolved through mutual discussion</li>
                <li>If unresolved, submitted to mediation</li>
                <li>If mediation fails, resolved through arbitration under the Arbitration and Conciliation Act, 1996</li>
                <li>The seat of arbitration shall be Mumbai, Maharashtra, India</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">13. Governing Law</h2>
              <p className="text-neutral-700 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Any legal proceedings shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">14. Severability</h2>
              <p className="text-neutral-700 leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">15. Contact Information</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-neutral-50 rounded-xl p-6">
                <p className="text-neutral-700 mb-2"><strong>{company.name}</strong></p>
                <p className="text-neutral-700 mb-2">{company.contact.address.street}</p>
                <p className="text-neutral-700 mb-2">{company.contact.address.city}, {company.contact.address.state} {company.contact.address.postalCode}</p>
                <p className="text-neutral-700 mb-2">Email: {company.contact.email.general}</p>
                <p className="text-neutral-700">Phone: {company.contact.phone.primary}</p>
              </div>
            </section>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-12">
            <a 
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition-colors"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

