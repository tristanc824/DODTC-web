"use client";

import { useState } from "react";
import { courses } from "@/data/courses";

export default function ClassRequestForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "", preferredDate: "", message: "" });

  const inputClass = "w-full bg-[#1e2535] border border-[#2a3347] rounded px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#ddac4f] transition-colors";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, type: "class-request" }) });
      setStatus(res.ok ? "success" : "error");
    } catch { setStatus("error"); }
  };

  if (status === "success") return (
    <div className="bg-green-900/30 border border-green-700 rounded-lg p-8 text-center">
      <p className="text-green-300 text-lg font-semibold mb-2">Request Submitted!</p>
      <p className="text-gray-300 text-sm">We&apos;ll reach out soon to confirm your class details.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Full Name *</label>
        <input type="text" name="name" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Your full name" />
      </div>
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Email *</label>
        <input type="email" name="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="you@example.com" />
      </div>
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Phone</label>
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass} placeholder="(555) 000-0000" />
      </div>
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Course *</label>
        <select name="course" required value={form.course} onChange={handleChange} className={inputClass}>
          <option value="">Select a course</option>
          {courses.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Preferred Start Date</label>
        <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} className={inputClass} />
      </div>
      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Additional Notes</label>
        <textarea name="message" rows={4} value={form.message} onChange={handleChange} className={inputClass} placeholder="Group size, location preference, etc." />
      </div>
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please email info@dodtc.com directly.</p>}
      <button type="submit" disabled={status === "submitting"} className="w-full btn-gold px-6 py-3 rounded font-bold uppercase tracking-widest disabled:opacity-60">
        {status === "submitting" ? "Submitting…" : "Submit Request"}
      </button>
    </form>
  );
}
