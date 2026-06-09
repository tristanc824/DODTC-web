import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getCourseBySlug, courses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.shortDesc,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const related = courses
    .filter((c) => c.category === course.category && c.slug !== course.slug)
    .slice(0, 3);

  const courseReviews = testimonials.slice(0, 3);
  const avgRating = 5.0;

  return (
    <>
      {/* Breadcrumb */}
      <nav className="bg-[#111827] border-b border-[#1e2535] py-3">
        <div className="max-w-7xl mx-auto px-4 text-sm text-gray-400">
          <Link href="/" className="hover:text-[#ddac4f]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/courses" className="hover:text-[#ddac4f]">Courses</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{course.title}</span>
        </div>
      </nav>

      <section className="section-slate py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Course image */}
              <div className="relative aspect-video rounded-lg overflow-hidden bg-[#1e2535] mb-6">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#ddac4f]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white font-bold">{avgRating.toFixed(1)}</span>
                <span className="text-gray-400 text-sm">({courseReviews.length} reviews)</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{course.title}</h1>
              <p className="text-[#ddac4f] text-sm font-bold uppercase tracking-wider mb-6">{course.category}</p>

              {/* Description */}
              <div className="prose prose-invert max-w-none">
                {course.description.split("\n").map((line, i) => (
                  <p key={i} className="text-gray-300 mb-3 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Sidebar — purchase card */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-[#1e2535] rounded-lg border border-[#2a3347] p-6">
                {course.price ? (
                  <>
                    <p className="text-4xl font-bold text-[#ddac4f] mb-1">
                      ${course.price.toLocaleString()}
                    </p>
                    {course.duration && (
                      <p className="text-gray-400 text-sm mb-6">{course.duration} bootcamp</p>
                    )}
                    {course.available ? (
                      <div className="space-y-3">
                        <Link
                          href={`/checkout?course=${course.slug}`}
                          className="block w-full text-center btn-gold px-6 py-3 rounded font-bold uppercase tracking-wider"
                        >
                          Add to Cart
                        </Link>
                        <Link
                          href={`/checkout?course=${course.slug}&direct=1`}
                          className="block w-full text-center btn-outline-gold px-6 py-3 rounded font-bold uppercase tracking-wider"
                        >
                          Buy Now
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-400 text-sm mb-4">
                          Currently no classes scheduled. Reach out if you&apos;re interested.
                        </p>
                        <Link
                          href="/contact"
                          className="block w-full text-center btn-outline-gold px-6 py-3 rounded font-bold uppercase tracking-wider"
                        >
                          Contact Us
                        </Link>
                      </div>
                    )}
                  </>
                ) : (
                  <div>
                    <p className="text-white font-semibold mb-2">No classes currently scheduled</p>
                    <p className="text-gray-400 text-sm mb-5">
                      Contact us at{" "}
                      <a href="mailto:info@dodtc.com" className="text-[#ddac4f] hover:underline">
                        info@dodtc.com
                      </a>{" "}
                      if you&apos;re interested in this course.
                    </p>
                    <Link
                      href="/contact"
                      className="block w-full text-center btn-outline-gold px-6 py-3 rounded font-bold uppercase tracking-wider"
                    >
                      Request This Course
                    </Link>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-[#2a3347] space-y-2 text-sm text-gray-400">
                  <div className="flex justify-between">
                    <span>Category</span>
                    <span className="text-white">{course.category}</span>
                  </div>
                  {course.duration && (
                    <div className="flex justify-between">
                      <span>Duration</span>
                      <span className="text-white">{course.duration}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Format</span>
                    <span className="text-white">In-person / Online</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Certification</span>
                    <span className="text-white">Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── You May Also Like ──────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="section-dark py-12 border-t border-[#1e2535]">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-white mb-8">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => (
                <Link
                  key={c.slug}
                  href={`/courses/${c.slug}`}
                  className="group bg-[#1e2535] rounded-lg overflow-hidden border border-[#1e2535] hover:border-[#ddac4f] transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-video relative bg-[#111827] overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold mb-1">{c.title}</h3>
                    {c.price && (
                      <p className="text-[#ddac4f] font-bold">${c.price.toLocaleString()}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Customer Reviews ──────────────────────────────────────── */}
      <section className="section-slate py-12 border-t border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-2">Customer Reviews</h2>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-5xl font-bold text-white">{avgRating.toFixed(1)}</span>
            <div>
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#ddac4f]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-400 text-sm">{courseReviews.length} reviews</p>
            </div>
          </div>

          <div className="space-y-6">
            {courseReviews.map((review) => (
              <div key={review.id} className="bg-[#1e2535] rounded-lg p-6 border border-[#2a3347]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-[#ddac4f] flex items-center justify-center text-[#0a0e1a] font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">{review.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[#ddac4f]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
