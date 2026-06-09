import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { instructors } from "@/data/instructors";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the instructors at DoD Training Center. Pierre Colombel, CEO & Founder, and Raymond Hughes, Lead Instructor — bringing military and industry expertise to cybersecurity education.",
};

const stats = [
  { value: "5,000+", label: "Students Certified" },
  { value: "95%", label: "Certification Exam Pass Rate" },
  { value: "2006", label: "Year Established" },
  { value: "5 Star", label: "Student Satisfaction Score" },
];

export default function AboutPage() {
  return (
    <>
      {/* Banner */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-[#0a0e1a]/80" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Empower your future with hands-on, expert-led cybersecurity training at
            DoD Training Center. Master practical skills to overcome digital challenges
            and achieve your unique career goals with confidence.
          </p>
        </div>
      </section>

      {/* Instructors */}
      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Meet Your Instructors</h2>
          <div className="space-y-16">
            {instructors.map((instructor, idx) => (
              <div
                key={instructor.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative h-80 rounded-lg overflow-hidden bg-[#1e2535]">
                    <Image
                      src={instructor.photo}
                      alt={instructor.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="bg-[#1e2535] rounded-lg p-8 border border-[#2a3347]">
                    <p className="text-[#ddac4f] text-xs font-bold uppercase tracking-widest mb-2">About</p>
                    <h3 className="text-2xl font-bold text-white mb-1">{instructor.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{instructor.title}</p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">{instructor.bio}</p>

                    <p className="text-[#ddac4f] text-xs font-bold uppercase tracking-widest mb-2">Distinction</p>
                    <p className="text-gray-300 text-sm leading-relaxed">{instructor.distinction}</p>

                    {instructor.quote && (
                      <div className="mt-6 border-l-2 border-[#ddac4f] pl-4">
                        <p className="text-[#ddac4f] font-bold italic">&ldquo;{instructor.quote}&rdquo;</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-dark py-14 border-y border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold text-[#ddac4f] mb-2">{stat.value}</p>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join thousands of students who have successfully launched their careers
            with us. Your certification is waiting.
          </p>
          <Link
            href="/courses"
            className="inline-block btn-gold px-10 py-4 rounded uppercase tracking-widest font-bold text-base"
          >
            Enroll Now
          </Link>
        </div>
      </section>
    </>
  );
}
