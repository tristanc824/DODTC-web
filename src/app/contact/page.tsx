import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with DoD Training Center. Training Center Locations in Stafford VA, West Coast, and Texas.",
};

const locations = [
  {
    name: "Headquarters",
    address: "475 Aquia Towne Center Drive, Suite 105\nStafford, VA 22554",
    phone: "(540) 907-2049",
    email: "info@dodtc.com",
  },
  {
    name: "West Coast",
    address: "San Diego, CA",
    phone: "858-215-6174",
    email: "info@dodtc.com",
  },
  {
    name: "Texas",
    address: "San Antonio, TX",
    phone: "(210) 699-4643",
    email: "texas@dodtc.com",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-[#0a0e1a]/80" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-xl">
            Have Questions? Reach Out to Our Friendly Team. We&apos;re Here to Help!
          </p>
        </div>
      </section>

      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Locations */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Training Center Locations</h2>
              <div className="space-y-5">
                {locations.map((loc) => (
                  <div key={loc.name} className="bg-[#1e2535] rounded-lg p-6 border border-[#2a3347]">
                    <h3 className="text-[#ddac4f] font-bold uppercase tracking-wider text-sm mb-3">
                      {loc.name}
                    </h3>
                    <address className="not-italic text-gray-300 text-sm space-y-1">
                      {loc.address.split("\n").map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                      <a href={`tel:${loc.phone}`} className="block hover:text-[#ddac4f] transition-colors">
                        {loc.phone}
                      </a>
                      <a href={`mailto:${loc.email}`} className="block hover:text-[#ddac4f] transition-colors">
                        {loc.email}
                      </a>
                    </address>
                  </div>
                ))}
              </div>

              {/* Webinar topics */}
              <div className="mt-8 bg-[#1e2535] rounded-lg p-6 border border-[#2a3347]">
                <h3 className="text-white font-bold mb-4">Webinar Topics</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  {[
                    "Hands-on Cybersecurity Training",
                    "Certification Preparation & Voucher(s)",
                    "Freelancer Skills to Land Projects",
                    "Opportunity to Gain Professional Referrals",
                  ].map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ddac4f] flex-shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
