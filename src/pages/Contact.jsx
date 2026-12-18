// Contact.jsx — controlled form with simple validation + success state.
// No backend wired up here — replace `handleSubmit` with your fetch / API call.
import { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  // Single state object holds all form fields
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // Show a success card after submit
  const [sent, setSent] = useState(false);

  // Generic change handler — works for input + textarea
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 
const handleSubmit = async (e) => {
  e.preventDefault();

  const response = await fetch("https://formspree.io/f/mdabrqrw", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  if (response.ok) {
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }
};
  return (
    <section className="mx-auto max-w-2xl px-5 sm:px-8 pt-16 sm:pt-20 pb-20">
      <h1 className="text-4xl sm:text-5xl font-bold animate-fade-in-up">
        <span className="text-shimmer animate-shimmer">Contact</span>
      </h1>
      <p className="mt-4 text-black animate-fade-in-up" style={{ animationDelay: "120ms" }}>
        Open to Full Stack, React Native, and Python Developer roles. Feel free to reach out or send a message!
      </p>

      {/* Success state */}
      {sent ? (
        <div className="mt-10 glass rounded-2xl p-6 flex items-start gap-3 animate-fade-in-up">
          <CheckCircle2 className="text-brown mt-0.5" />
          <div>
            <p className="font-semibold">Message sent!</p>
            <p className="text-sm text-black">I'll get back to you shortly.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 glass rounded-2xl p-6 space-y-4 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          {/* Name */}
          <div>
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <input
              id="name" name="name" required
              value={form.name} onChange={onChange}
              className="mt-1 w-full rounded-lg bg-beige border border-brown/30 px-3 py-2 outline-none focus:border-brown transition"
            />
          </div>
          {/* Email */}
          <div>
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <input
              id="email" name="email" type="email" required
              value={form.email} onChange={onChange}
              className="mt-1 w-full rounded-lg bg-beige border border-brown/30 px-3 py-2 outline-none focus:border-brown transition"
            />
          </div>
          {/* Message */}
          <div>
            <label className="text-sm font-medium" htmlFor="message">Message</label>
            <textarea
              id="message" name="message" required rows={5}
              value={form.message} onChange={onChange}
              className="mt-1 w-full rounded-lg bg-beige border border-brown/30 px-3 py-2 outline-none focus:border-brown transition resize-none"
            />
          </div>

          {/* Submit + alt mail link */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="btn-pop inline-flex items-center gap-2 rounded-full bg-brown text-beige px-5 py-2.5 text-sm font-medium"
            >
              <Send size={16} /> Send message
            </button>
            <a
              href="mailto:swathisuresh076@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-black hover:text-brown"
            >
              <Mail size={16} /> swathisuresh076@gmail.com
            </a>
          </div>
        </form>
      )}
    </section>
  );
}
