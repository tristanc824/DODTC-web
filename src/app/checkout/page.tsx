"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCourseBySlug } from "@/data/courses";
import { useCart } from "@/context/CartContext";
import type { Course } from "@/data/courses";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const courseSlug = searchParams.get("course");
  const { items, addItem, removeItem } = useCart();

  const [singleCourse, setSingleCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (courseSlug) {
      const c = getCourseBySlug(courseSlug);
      if (c?.price) {
        setSingleCourse(c);
        addItem(c);
      }
    }
  }, [courseSlug, addItem]);

  const checkoutItems = courseSlug && singleCourse ? [singleCourse] : items.map((i) => getCourseBySlug(i.slug)).filter(Boolean) as Course[];

  const total = checkoutItems.reduce((sum, c) => sum + (c.price ?? 0), 0);

  const handleCheckout = async () => {
    if (!checkoutItems.length) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slugs: checkoutItems.map((c) => c.slug) }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error ?? "Something went wrong");
        setLoading(false);
      }
    } catch {
      setError("Network error — please try again");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen section-dark py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-white mb-2">Checkout</h1>
        <p className="text-gray-400 mb-10">Review your courses before completing your purchase.</p>

        {checkoutItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-6">Your cart is empty.</p>
            <Link href="/courses" className="btn-gold px-8 py-3 rounded font-bold uppercase tracking-wider">
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course list */}
            <div className="lg:col-span-2 space-y-4">
              {checkoutItems.map((course) => (
                <div key={course.slug} className="flex gap-4 bg-[#1e2535] rounded-lg p-4 border border-[#2a3347]">
                  <div className="relative w-24 h-16 flex-shrink-0 rounded overflow-hidden bg-[#111827]">
                    <Image src={course.image} alt={course.title} fill className="object-cover" sizes="96px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold truncate">{course.title}</h3>
                    <p className="text-gray-400 text-sm">{course.category}</p>
                    {course.duration && <p className="text-gray-500 text-xs mt-1">{course.duration} bootcamp</p>}
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="text-[#ddac4f] font-bold text-lg">${course.price?.toLocaleString()}</p>
                    {!courseSlug && (
                      <button
                        onClick={() => removeItem(course.slug)}
                        className="text-gray-500 hover:text-red-400 text-xs transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-[#1e2535] rounded-lg border border-[#2a3347] p-6 sticky top-20">
                <h2 className="text-white font-bold text-lg mb-5">Order Summary</h2>

                <div className="space-y-2 mb-5 text-sm">
                  {checkoutItems.map((c) => (
                    <div key={c.slug} className="flex justify-between text-gray-400">
                      <span className="truncate mr-2">{c.title}</span>
                      <span className="text-white flex-shrink-0">${c.price?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#2a3347] pt-4 mb-6">
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total</span>
                    <span className="text-[#ddac4f]">${total.toLocaleString()}</span>
                  </div>
                </div>

                {error && (
                  <p className="text-red-400 text-sm mb-4">{error}</p>
                )}

                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full btn-gold py-3 rounded font-bold uppercase tracking-wider disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Redirecting…" : "Pay Now with Stripe"}
                </button>

                <p className="text-gray-500 text-xs mt-4 text-center leading-relaxed">
                  Secure payment via Stripe. After purchase you will be redirected to the DoDTC LMS.
                </p>

                <div className="mt-4 pt-4 border-t border-[#2a3347] text-xs text-gray-500 space-y-1">
                  <p>Need assistance? Call <a href="tel:5409072049" className="text-[#ddac4f]">(540) 907-2049</a></p>
                  <p>or email <a href="mailto:info@dodtc.com" className="text-[#ddac4f]">info@dodtc.com</a></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen section-dark flex items-center justify-center"><p className="text-gray-400">Loading...</p></div>}>
      <CheckoutContent />
    </Suspense>
  );
}
