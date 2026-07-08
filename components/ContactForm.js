"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    // TODO: wire this up to your real form handler (email API, CRM, etc.)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-md border border-line bg-[#EEEEEE] p-8 text-center md:p-10">
        <p className="font-serif text-2xl text-[#2b2b2b]">Thanks for reaching out.</p>
        <p className="mt-2 text-sm text-muted md:text-base">
          We&apos;ll get back to you as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[#2b2b2b]">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-[#2b2b2b]
            outline-none transition-shadow duration-200 focus:border-accent focus:shadow-md"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#2b2b2b]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-[#2b2b2b]
            outline-none transition-shadow duration-200 focus:border-accent focus:shadow-md"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[#2b2b2b]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Questions about RGB, our strategies, events, or the newsletter…"
          className="w-full resize-none rounded-md border border-line bg-white px-4 py-3 text-sm
            text-[#2b2b2b] outline-none transition-shadow duration-200 focus:border-accent focus:shadow-md"
        />
      </div>

      <button
        type="submit"
        className="w-fit rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white
          transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-hover
          hover:shadow-lg hover:shadow-brand/30 active:translate-y-0"
      >
        Send Message
      </button>
    </form>
  );
}