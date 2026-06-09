import Link from "next/link";
import Image from "next/image";
import { getFeaturedCourses, courses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";

const whyChooseUs = [
  {
    title: "Government/Military Compliance",
    desc: "We specialize in delivering comprehensive cybersecurity training designed to meet DoDD 8140 compliance requirements.",
  },
  {
    title: "Pearson Vue Mobile Testing Center",
    desc: "As a Certified Pearson Vue Mobile Testing Center, we offer the convenience of onsite testing at the conclusion of bootcamps.",
  },
  {
    title: "Flexible and Convenient Learning Options",
    desc: "Enjoy flexible and convenient learning options that fit your busy schedule, including online and in-person classes.",
  },
  {
    title: "Experienced and Qualified Instructors",
    desc: "Learn from experienced instructors who bring real-world expertise and insights to every lesson.",
  },
];

const stats = [
  { value: "5,000+", label: "Students Certified" },
  { value: "95%", label: "Certification Exam Pass Rate" },
  { value: "2006", label: "Year Established" },
  { value: "5 Star", label: "Student Satisfaction Score" },
];

const clientLogos = Array.from({ length: 10 }, (_, i) => ({
  src: `/images/clients/client-${i + 1}.png`,
  alt: `Client ${i + 1}`,
}));

export default function HomePage() {
  const featured = getFeaturedCourses();
  const upcomingCourses = courses.filter((c) => c.available).slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/90 via-[#0a0e1a]/70 to-[#0a0e1a]/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24">
          <div className="max-w-2xl">
            <p className="text-[#ddac4f] text-sm font-bold uppercase tracking-widest mb-4">
              Targeted Cybersecurity Training and Certification
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              In-Depth Exam Preparation{" "}
              <span className="text-[#ddac4f]">and Practical Training</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Unlock your potential with our integrated exam preparation and
              hands-on training. Stay ahead in the ever-evolving digital
              landscape with our tailored programs.
            </p>
            <Link
              href="/courses"
              className="inline-block btn-gold px-8 py-4 rounded text-base uppercase tracking-widest font-bold"
            >
              View Courses
            </Link>
          </div>
        </div>
      </section>

      {/* ── Upcoming Courses ─────────────────────────────────────── */}
      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white">Upcoming Courses</h2>
            <Link
              href="/courses"
              className="btn-outline-gold px-6 py-2 rounded text-sm uppercase tracking-widest"
            >
              View All Courses
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingCourses.map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group bg-[#1e2535] rounded-lg overflow-hidden hover:border-[#ddac4f] border border-transparent transition-all duration-200 hover:-translate-y-1"
              >
                <div className="aspect-video relative bg-[#111827] flex items-center justify-center overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[#ddac4f] text-xs font-bold uppercase tracking-wider">
                    {course.category}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-1 mb-2">{course.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{course.shortDesc}</p>
                  {course.price && (
                    <p className="text-[#ddac4f] font-bold mt-3">
                      ${course.price.toLocaleString()}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="section-dark py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/images/why-choose-us.jpg"
                alt="DoD Training Center instructors"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a]/60 to-transparent" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Why Choose Us</h2>
              <div className="space-y-6">
                {whyChooseUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-[#ddac4f]" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Courses ─────────────────────────────────────── */}
      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Advance Your Skills With Our Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featured.map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group bg-[#1e2535] rounded-lg overflow-hidden border border-[#1e2535] hover:border-[#ddac4f] transition-all duration-200 hover:-translate-y-1"
              >
                <div className="aspect-video relative bg-[#111827] overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {course.price && (
                    <div className="absolute top-3 left-3 bg-[#ddac4f] text-[#0a0e1a] text-xs font-bold px-2 py-1 rounded">
                      ${course.price.toLocaleString()}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-[#ddac4f] text-xs font-bold uppercase tracking-wider">
                    {course.category}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-1 mb-2">{course.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3">{course.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/courses"
              className="inline-block btn-outline-gold px-8 py-3 rounded uppercase tracking-widest text-sm font-bold"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* ── COOL & Tuition Assistance ─────────────────────────────── */}
      <section className="section-dark py-20 border-y border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              COOL &amp; Tuition Assistance:{" "}
              <span className="text-[#ddac4f]">Empowering Career Growth.</span>
            </h2>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              Empower your future today with DoDTC—unlock educational
              opportunities, earn certifications, and boost your career with
              COOL &amp; Tuition Assistance.
            </p>
            <p className="text-gray-400 text-base mb-8">
              Reach out to DoD Training Center via Email,{" "}
              <a href="mailto:info@dodtc.com" className="text-[#ddac4f] hover:underline">
                info@dodtc.com
              </a>
              , or by phone to discuss current available options for tuition
              assistance along with available options for payment plans.
            </p>
            <Link
              href="/contact"
              className="inline-block btn-gold px-8 py-4 rounded uppercase tracking-widest font-bold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Our Trusted Partners ─────────────────────────────────── */}
      <section className="section-dark py-16 border-y border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Our <span className="text-[#ddac4f]">Trusted</span> Partners In
            Cybersecurity Excellence.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We proudly train and support professionals from across the
            Department of Defense, federal agencies, and leading government
            contractors.
          </p>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="section-slate py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Testimonials</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Unveil Inspiring Success Stories from Our Alumni. Listen to the
              Jaw-Dropping Transformations in Their Careers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {testimonials.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="bg-[#1e2535] rounded-lg p-6 flex flex-col border border-[#2a3347]"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#ddac4f]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic flex-1 mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-[#ddac4f] text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/reviews"
              className="inline-block btn-outline-gold px-8 py-3 rounded uppercase tracking-widest text-sm font-bold"
            >
              View All Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────── */}
      <section className="section-dark py-14 border-t border-[#1e2535]">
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

      {/* ── Our Clients ──────────────────────────────────────────── */}
      <section className="section-slate py-16 border-t border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Our Clients
          </h2>
          <div className="marquee-track relative overflow-hidden">
            {/* edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#111827] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#111827] to-transparent" />
            <div className="marquee gap-12 py-2">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <div
                  key={i}
                  className="relative h-16 w-40 flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-contain"
                    sizes="160px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
