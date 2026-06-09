"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { courses, categories, type Category } from "@/data/courses";

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sortBy, setSortBy] = useState<"featured" | "alpha" | "price-asc" | "price-desc">("featured");

  const filtered = courses.filter(
    (c) => activeCategory === "All" || c.category === activeCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "alpha") return a.title.localeCompare(b.title);
    if (sortBy === "price-asc") return (a.price ?? 9999) - (b.price ?? 9999);
    if (sortBy === "price-desc") return (b.price ?? 0) - (a.price ?? 0);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <>
      {/* Header banner */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-[#0a0e1a]/80" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Advance Your Skills With Our Courses
          </h1>
        </div>
      </section>

      <section className="section-slate py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category filter */}
          <div className="mb-8">
            <h2 className="text-white font-bold text-xl mb-5">Course by Certifying body</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveCategory("All")}
                className={`px-5 py-2 rounded border text-sm font-semibold uppercase tracking-wider transition-colors ${
                  activeCategory === "All"
                    ? "bg-[#ddac4f] border-[#ddac4f] text-[#0a0e1a]"
                    : "border-[#2a3347] text-gray-300 hover:border-[#ddac4f] hover:text-white"
                }`}
              >
                All
              </button>
              {categories.map((cat) => {
                const count = courses.filter((c) => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2 rounded border text-sm font-semibold uppercase tracking-wider transition-colors ${
                      activeCategory === cat
                        ? "bg-[#ddac4f] border-[#ddac4f] text-[#0a0e1a]"
                        : "border-[#2a3347] text-gray-300 hover:border-[#ddac4f] hover:text-white"
                    }`}
                  >
                    {cat} {count > 0 && <span className="ml-1 opacity-70">({count})</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort + count bar */}
          <div className="flex items-center justify-between mb-6 border-b border-[#1e2535] pb-4">
            <p className="text-gray-400 text-sm">
              <span className="text-white font-semibold">{sorted.length}</span> courses
            </p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-[#1e2535] text-white border border-[#2a3347] rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#ddac4f]"
              >
                <option value="featured">Featured</option>
                <option value="alpha">Alphabetical A-Z</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Course grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((course) => (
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {!course.available && (
                    <div className="absolute inset-0 bg-[#0a0e1a]/60 flex items-center justify-center">
                      <span className="text-gray-300 text-xs font-semibold uppercase tracking-wider bg-[#0a0e1a]/80 px-3 py-1 rounded">
                        No Classes Scheduled
                      </span>
                    </div>
                  )}
                  {course.featured && (
                    <div className="absolute top-3 right-3 bg-[#ddac4f] text-[#0a0e1a] text-xs font-bold px-2 py-0.5 rounded">
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-[#ddac4f] text-xs font-bold uppercase tracking-wider">
                    {course.category}
                  </span>
                  <h3 className="text-white font-bold text-base mt-1 mb-2">{course.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{course.shortDesc}</p>
                  <div className="mt-3 flex items-center justify-between">
                    {course.price ? (
                      <span className="text-[#ddac4f] font-bold">
                        ${course.price.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-gray-500 text-sm">Contact for pricing</span>
                    )}
                    <span className="text-gray-500 text-xs">{course.duration}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
