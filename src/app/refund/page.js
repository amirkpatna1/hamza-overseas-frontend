import { Header, Footer } from '@/components/layout';
import { siteConfig } from '@/config/site.config';

export const metadata = {
  title: 'Refund Policy | Hamza Overseas Pvt Ltd',
  description: 'Refund Policy for Hamza Overseas Pvt Ltd - Understand our refund terms and conditions for international job placement services.',
};

export default function RefundPolicy() {
  const { company } = siteConfig;
  
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 font-serif mb-4">Refund Policy</h1>
            <p className="text-neutral-600">Last updated: January 1, 2025</p>
          </div>

          {/* Highlight Box */}
          <div className="bg-primary-50 border border-primary-200 rounded-xl p-6 mb-10">
            <h3 className="text-lg font-bold text-primary-800 mb-2">Our Commitment</h3>
            <p className="text-primary-700">
              At {company.name}, we believe in fair and transparent policies. We offer a "No Placement, No Fee" guarantee on select packages, ensuring your investment is protected.
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">1. Overview</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                This Refund Policy outlines the terms and conditions under which refunds may be provided for services rendered by {company.name}. We are committed to ensuring client satisfaction while maintaining fair business practices.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Please read this policy carefully before availing our services. By engaging our services, you acknowledge that you have read, understood, and agree to this Refund Policy.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">2. Refund Eligibility by Service Stage</h2>
              
              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-neutral-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-neutral-100">
                      <th className="border border-neutral-200 px-4 py-3 text-left font-semibold text-neutral-800">Stage</th>
                      <th className="border border-neutral-200 px-4 py-3 text-left font-semibold text-neutral-800">Refund Percentage</th>
                      <th className="border border-neutral-200 px-4 py-3 text-left font-semibold text-neutral-800">Conditions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">Before Profile Assessment</td>
                      <td className="border border-neutral-200 px-4 py-3 text-green-600 font-semibold">100% Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Within 7 days of registration</td>
                    </tr>
                    <tr className="bg-neutral-50">
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">After Profile Assessment</td>
                      <td className="border border-neutral-200 px-4 py-3 text-amber-600 font-semibold">75% Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Before job matching begins</td>
                    </tr>
                    <tr>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">During Job Matching</td>
                      <td className="border border-neutral-200 px-4 py-3 text-amber-600 font-semibold">50% Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Before any interview is scheduled</td>
                    </tr>
                    <tr className="bg-neutral-50">
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">After Interview Scheduled</td>
                      <td className="border border-neutral-200 px-4 py-3 text-orange-600 font-semibold">25% Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Before offer letter is received</td>
                    </tr>
                    <tr>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">After Offer Letter Received</td>
                      <td className="border border-neutral-200 px-4 py-3 text-red-600 font-semibold">No Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Service substantially completed</td>
                    </tr>
                    <tr className="bg-neutral-50">
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-700">Visa Processing Stage</td>
                      <td className="border border-neutral-200 px-4 py-3 text-red-600 font-semibold">No Refund</td>
                      <td className="border border-neutral-200 px-4 py-3 text-neutral-600">Government fees are non-refundable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">3. "No Placement, No Fee" Guarantee</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                For clients enrolled in our Premium and Executive packages, we offer a "No Placement, No Fee" guarantee under the following conditions:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>You have provided accurate and complete information</li>
                <li>You have actively participated in the job search process</li>
                <li>You have attended all scheduled interviews</li>
                <li>You have not rejected more than 2 suitable job offers</li>
                <li>The guarantee period is 12 months from registration</li>
              </ul>
              <p className="text-neutral-700 leading-relaxed">
                If no placement is achieved within the guarantee period despite meeting all conditions, you are entitled to a full refund of placement fees (excluding government fees, documentation charges, and third-party expenses).
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">4. Non-Refundable Items</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                The following fees and charges are non-refundable under any circumstances:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Embassy/Consulate visa application fees</li>
                <li>Medical examination charges</li>
                <li>Police clearance certificate fees</li>
                <li>Document attestation and apostille charges</li>
                <li>Translation and notarization fees</li>
                <li>Courier and shipping charges</li>
                <li>Training program fees (after attendance)</li>
                <li>IELTS/PTE examination fees</li>
                <li>Air tickets and travel arrangements</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">5. Visa Rejection Refund</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                In case of visa rejection, the following refund policy applies:
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-4">
                <h4 className="font-semibold text-amber-800 mb-2">First Visa Rejection</h4>
                <p className="text-amber-700">
                  We will reapply for the visa at no additional processing fee (government fees may apply). If you choose not to reapply, a 50% refund of our service fee will be provided.
                </p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h4 className="font-semibold text-red-800 mb-2">Second Visa Rejection</h4>
                <p className="text-red-700">
                  No refund will be provided as significant resources have been utilized. However, we may offer alternative country options if available.
                </p>
              </div>
              <p className="text-neutral-700 leading-relaxed mt-4">
                <strong>Note:</strong> Visa rejections due to false information or criminal history provided by the client do not qualify for any refund.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">6. Cancellation by Client</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                You may cancel your application at any time by submitting a written request via email to {company.contact.email.support}. The refund amount will be calculated based on the service stage at the time of cancellation (as per Section 2).
              </p>
              <p className="text-neutral-700 leading-relaxed">
                <strong>Cancellation Fee:</strong> A processing fee of ₹5,000 or 5% of the refund amount (whichever is higher) will be deducted from all refunds.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">7. Cancellation by Company</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                If we cancel your application due to circumstances within our control (e.g., inability to provide promised services), you will receive a full refund of all fees paid.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                If cancellation is due to factors attributable to you (e.g., providing false information, failure to cooperate), no refund will be provided.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">8. Refund Process</h2>
              <h3 className="text-xl font-semibold text-neutral-800 mb-3">8.1 How to Request a Refund</h3>
              <ol className="list-decimal pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Submit a written refund request to {company.contact.email.support}</li>
                <li>Include your full name, registration ID, and reason for refund</li>
                <li>Attach any supporting documents</li>
                <li>Our team will acknowledge receipt within 2 business days</li>
              </ol>

              <h3 className="text-xl font-semibold text-neutral-800 mb-3">8.2 Processing Time</h3>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Refund requests are reviewed within 7-10 business days</li>
                <li>Once approved, refunds are processed within 15-20 business days</li>
                <li>Refunds will be credited to the original payment method</li>
                <li>Bank transfer refunds may take additional 3-5 business days</li>
              </ul>

              <h3 className="text-xl font-semibold text-neutral-800 mb-3">8.3 Required Documentation</h3>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Original payment receipts</li>
                <li>Copy of signed service agreement</li>
                <li>Bank account details for refund (if different from payment source)</li>
                <li>Any relevant correspondence</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">9. Disputes</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                If you disagree with a refund decision, you may:
              </p>
              <ol className="list-decimal pl-6 text-neutral-700 space-y-2">
                <li>Request a review by emailing {company.contact.email.support} with "Refund Dispute" in the subject line</li>
                <li>A senior manager will review your case within 10 business days</li>
                <li>If still unresolved, you may escalate through the dispute resolution process outlined in our Terms of Service</li>
              </ol>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">10. Special Circumstances</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                In cases of genuine hardship or exceptional circumstances (e.g., medical emergencies, bereavement), we may consider refund requests on a case-by-case basis, even if they fall outside the standard policy. Please contact our support team to discuss.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">11. Policy Updates</h2>
              <p className="text-neutral-700 leading-relaxed">
                We reserve the right to modify this Refund Policy at any time. Changes will be effective upon posting on our website. The policy applicable to your case will be the one in effect at the time of your registration.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">12. Contact Us</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                For refund-related inquiries, please contact:
              </p>
              <div className="bg-neutral-50 rounded-xl p-6">
                <p className="text-neutral-700 mb-2"><strong>{company.name}</strong></p>
                <p className="text-neutral-700 mb-2">Refund & Accounts Department</p>
                <p className="text-neutral-700 mb-2">{company.contact.address.street}</p>
                <p className="text-neutral-700 mb-2">{company.contact.address.city}, {company.contact.address.state} {company.contact.address.postalCode}</p>
                <p className="text-neutral-700 mb-2">Email: {company.contact.email.support}</p>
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

