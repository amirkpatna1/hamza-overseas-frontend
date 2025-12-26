import { Header, Footer } from '@/components/layout';
import { siteConfig } from '@/config/site.config';

export const metadata = {
  title: 'Privacy Policy | Hamza Overseas Pvt Ltd',
  description: 'Privacy Policy for Hamza Overseas Pvt Ltd - Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicy() {
  const { company } = siteConfig;
  
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 font-serif mb-4">Privacy Policy</h1>
            <p className="text-neutral-600">Last updated: January 1, 2025</p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">1. Introduction</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                {company.name} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-neutral-800 mb-3">2.1 Personal Information</h3>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We may collect personal information that you voluntarily provide when using our services, including:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li>Name, email address, and phone number</li>
                <li>Postal address and location information</li>
                <li>Educational qualifications and work experience</li>
                <li>Passport and visa details</li>
                <li>Resume/CV and professional documents</li>
                <li>Financial information for service payments</li>
                <li>Communication preferences</li>
              </ul>

              <h3 className="text-xl font-semibold text-neutral-800 mb-3">2.2 Automatically Collected Information</h3>
              <p className="text-neutral-700 leading-relaxed mb-4">
                When you visit our website, we automatically collect certain information, including:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Device information (browser type, operating system)</li>
                <li>IP address and location data</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referral URLs and search terms</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">3. How We Use Your Information</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Processing your job applications and visa requests</li>
                <li>Matching you with suitable employment opportunities</li>
                <li>Communicating with you about our services</li>
                <li>Sending newsletters and promotional materials (with your consent)</li>
                <li>Improving our website and services</li>
                <li>Complying with legal obligations</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">4. Information Sharing</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
                <li><strong>Employers:</strong> To facilitate job placements and interviews</li>
                <li><strong>Government Agencies:</strong> For visa processing and compliance</li>
                <li><strong>Partner Agencies:</strong> Trusted recruitment partners in destination countries</li>
                <li><strong>Service Providers:</strong> Third parties who assist in our operations</li>
                <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
              </ul>
              <p className="text-neutral-700 leading-relaxed">
                We do not sell your personal information to third parties for marketing purposes.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">5. Data Security</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We implement appropriate technical and organizational security measures to protect your personal information, including:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Encryption of sensitive data in transit and at rest</li>
                <li>Secure access controls and authentication</li>
                <li>Regular security audits and assessments</li>
                <li>Employee training on data protection</li>
                <li>Physical security measures for our offices</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">6. Data Retention</h2>
              <p className="text-neutral-700 leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, typically for the duration of our business relationship plus an additional period for legal compliance (usually 7 years after the last interaction). You may request deletion of your data at any time, subject to legal requirements.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">7. Your Rights</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Under applicable data protection laws, you have the right to:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li>Access your personal information</li>
                <li>Correct inaccurate or incomplete data</li>
                <li>Request deletion of your data</li>
                <li>Object to or restrict processing</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
                <li>Lodge a complaint with a supervisory authority</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">8. Cookies Policy</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                We use cookies and similar technologies to enhance your experience. You can control cookie preferences through your browser settings. Types of cookies we use:
              </p>
              <ul className="list-disc pl-6 text-neutral-700 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand website usage</li>
                <li><strong>Marketing Cookies:</strong> Used for targeted advertising (with consent)</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">9. International Transfers</h2>
              <p className="text-neutral-700 leading-relaxed">
                As an international recruitment agency, your data may be transferred to countries outside India. We ensure appropriate safeguards are in place, including standard contractual clauses and data protection agreements with our partners.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">10. Children's Privacy</h2>
              <p className="text-neutral-700 leading-relaxed">
                Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from minors. If we become aware that we have collected data from a minor, we will take steps to delete it.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">11. Changes to This Policy</h2>
              <p className="text-neutral-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on our website and updating the "Last updated" date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">12. Contact Us</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-neutral-50 rounded-xl p-6">
                <p className="text-neutral-700 mb-2"><strong>{company.name}</strong></p>
                <p className="text-neutral-700 mb-2">Data Protection Officer</p>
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

