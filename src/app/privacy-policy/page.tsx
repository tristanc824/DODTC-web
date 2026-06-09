import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <section className="section-slate py-16">
      <div className="max-w-3xl mx-auto px-4 prose prose-invert prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300">
        <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-8">Last updated: January 1, 2024</p>

        <h2>Information We Collect</h2>
        <p>We collect information you provide directly to us when you register for courses, contact us, or use our services. This may include your name, email address, phone number, and payment information.</p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To process course registrations and payments</li>
          <li>To communicate with you about courses, schedules, and updates</li>
          <li>To provide customer support</li>
          <li>To improve our services</li>
        </ul>

        <h2>Information Sharing</h2>
        <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.</p>

        <h2>Data Security</h2>
        <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

        <h2>Cookies</h2>
        <p>We use cookies to improve your experience on our site. You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can modify your browser settings to decline cookies if you prefer.</p>

        <h2>Contact Us</h2>
        <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:info@dodtc.com" className="text-[#ddac4f]">info@dodtc.com</a> or call (540) 907-2049.</p>
      </div>
    </section>
  );
}
