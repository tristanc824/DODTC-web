"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { courses, categories } from "@/data/courses";
import { useCart } from "@/context/CartContext";

const coursesByCategory = categories.map((cat) => ({
  category: cat,
  items: courses.filter((c) => c.category === cat),
}));

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileCourses, setMobileCourses] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-[#0a0e1a] border-b border-[#1e2535] py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs text-gray-300">
          <span>Training Center Locations</span>
          <div className="flex items-center gap-6">
            <a href="tel:+15409072049" className="hover:text-[#ddac4f] transition-colors">
              Head Quarters: (540) 907-2049
            </a>
            <a href="mailto:info@dodtc.com" className="hover:text-[#ddac4f] transition-colors">
              info@dodtc.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-[#0a0e1a]/95 backdrop-blur-sm border-b border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="DoD Training Center"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
            <span className="text-white font-bold text-sm hidden sm:block leading-tight">
              DoD Training<br />Center
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {/* Courses dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
            >
              <button className="flex items-center gap-1 text-white text-sm font-semibold px-4 py-2 hover:text-[#ddac4f] transition-colors tracking-wide uppercase">
                Courses
                <svg className="w-3 h-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {coursesOpen && (
                <div className="absolute top-full left-0 w-[680px] bg-[#111827] border border-[#1e2535] shadow-2xl rounded-b-lg p-6 grid grid-cols-4 gap-4">
                  {coursesByCategory.map(({ category, items }) => (
                    <div key={category}>
                      <p className="text-[#ddac4f] text-xs font-bold uppercase tracking-widest mb-2">
                        {category}
                      </p>
                      {items.map((course) => (
                        <Link
                          key={course.slug}
                          href={`/courses/${course.slug}`}
                          className="block text-gray-300 text-xs py-0.5 hover:text-white transition-colors"
                        >
                          {course.title}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="text-white text-sm font-semibold px-4 py-2 hover:text-[#ddac4f] transition-colors tracking-wide uppercase"
            >
              Contact Us
            </Link>

            {/* More dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button className="flex items-center gap-1 text-white text-sm font-semibold px-4 py-2 hover:text-[#ddac4f] transition-colors tracking-wide uppercase">
                More
                <svg className="w-3 h-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {moreOpen && (
                <div className="absolute top-full right-0 w-48 bg-[#111827] border border-[#1e2535] shadow-2xl rounded-b-lg py-2">
                  {[
                    { label: "About Us", href: "/about" },
                    { label: "Reviews", href: "/reviews" },
                    { label: "Class Creation Request", href: "/classes" },
                    { label: "Privacy Policy", href: "/privacy-policy" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-gray-300 text-sm hover:text-white hover:bg-[#1e2535] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/checkout"
              className="relative ml-2 p-2 text-gray-300 hover:text-[#ddac4f] transition-colors"
              aria-label="Cart"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ddac4f] text-[#0a0e1a] text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <a
              href="https://lms.dodtc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-white text-sm font-semibold px-4 py-2 border border-[#ddac4f] rounded hover:bg-[#ddac4f] hover:text-[#0a0e1a] transition-colors tracking-wide uppercase"
            >
              Login
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#111827] border-t border-[#1e2535] px-4 pb-4">
            <button
              className="w-full text-left text-white font-semibold py-3 flex items-center justify-between"
              onClick={() => setMobileCourses(!mobileCourses)}
            >
              Courses
              <svg className={`w-4 h-4 transition-transform ${mobileCourses ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileCourses && (
              <div className="pl-4 pb-2 space-y-1">
                {courses.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/courses/${c.slug}`}
                    className="block text-gray-300 text-sm py-1 hover:text-[#ddac4f]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            )}
            {[
              { label: "Contact Us", href: "/contact" },
              { label: "About Us", href: "/about" },
              { label: "Reviews", href: "/reviews" },
              { label: "Class Creation Request", href: "/classes" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-white font-semibold py-3 border-t border-[#1e2535]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://lms.dodtc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-center btn-gold px-4 py-2 rounded"
            >
              Login
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
