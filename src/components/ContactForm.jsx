import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Client Lead:", formData);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-xl px-6 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        Request a Quote
      </h2>

      {submitted ? (
        <div className="mt-6 rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
          Thanks, {formData.name}! We will get back to you within 24 hours.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="text"
            required
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none"
          />
          <input
            type="email"
            required
            placeholder="Work Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none"
          />
          <textarea
            rows="4"
            required
            placeholder="Tell us about your project..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </section>
  );
}