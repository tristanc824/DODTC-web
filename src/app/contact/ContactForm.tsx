"use client";

import { useState } from "react";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-[#1e2535] border border-[#2a3347] rounded px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#ddac4f] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">
            First Name <span className="text-[#ddac4f]">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            required
            value={form.firstName}
            onChange={handleChange}
            placeholder="First name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">
            Last Name <span className="text-[#ddac4f]">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            required
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last name"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">
          Email <span className="text-[#ddac4f]">*</span>
        </label>
        <input
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">
          Phone
        </label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="(555) 000-0000"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">
          Message <span className="text-[#ddac4f]">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          className={inputClass}
        />
      </div>

      {status === "success" && (
        <div className="bg-green-900/30 border border-green-700 rounded px-4 py-3 text-green-300 text-sm">
          Message sent! We&apos;ll get back to you shortly.
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-900/30 border border-red-700 rounded px-4 py-3 text-red-300 text-sm">
          Something went wrong. Please try emailing us directly at{" "}
          <a href="mailto:info@dodtc.com" className="underline">
            info@dodtc.com
          </a>
          .
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full btn-gold px-6 py-3 rounded font-bold uppercase tracking-widest disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
