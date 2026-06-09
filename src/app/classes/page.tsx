import type { Metadata } from "next";
import ClassRequestForm from "./ClassRequestForm";

export const metadata: Metadata = {
  title: "Class Creation Request",
  description: "Request a class at DoD Training Center. Submit your preferred dates and course.",
};

export default function ClassesPage() {
  return (
    <>
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }} />
        <div className="absolute inset-0 bg-[#0a0e1a]/80" />
        <div className="relative max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Class Creation Request</h1>
          <p className="text-gray-300 text-lg max-w-xl">
            Submit your preferred dates and we&apos;ll work to schedule a class that fits your needs.
          </p>
        </div>
      </section>
      <section className="section-slate py-16">
        <div className="max-w-2xl mx-auto px-4">
          <ClassRequestForm />
        </div>
      </section>
    </>
  );
}
