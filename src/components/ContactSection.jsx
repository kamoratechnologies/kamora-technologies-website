import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL, LINKEDIN } from "../site";

const services = [
  "Website or web platform",
  "Mobile app",
  "CRM",
  "ERP",
  "Custom application",
  "Appointment or booking system",
  "AI chatbot or agent",
  "AI automation",
  "AI integration or RAG",
  "Not sure yet",
];

export default function ContactSection() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("sent");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="bg-navy text-white">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-28">
        <div>
          <h2 className="section-title">Which task wastes the most time in your company?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#c9d5e3]">
            Tell us in your own words. No technical details needed. We will answer with an honest idea, even if it is that you
            don&apos;t need new software.
          </p>
          <p className="mt-8 font-semibold">Prefer email?</p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block break-all py-2 text-lg text-gold underline underline-offset-4 hover:text-white"
          >
            {EMAIL}
          </a>
          <p className="mt-4">
            <a href={LINKEDIN} className="inline-block py-2 underline underline-offset-4 hover:text-gold">
              Follow us on LinkedIn
            </a>
          </p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="cut bg-white p-6 text-navy sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-semibold" htmlFor="name">
                Your name
              </label>
              <input id="name" name="name" className="field" type="text" autoComplete="name" required />
            </div>
            <div>
              <label className="mb-1.5 block font-semibold" htmlFor="email">
                Your email
              </label>
              <input id="email" name="email" className="field" type="email" autoComplete="email" required />
            </div>
          </div>
          <label className="mb-1.5 mt-5 block font-semibold" htmlFor="service">
            What do you need?
          </label>
          <select id="service" name="service" className="field" defaultValue="Not sure yet">
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <label className="mb-1.5 mt-5 block font-semibold" htmlFor="message">
            What should be easier?
          </label>
          <textarea
            id="message"
            name="message"
            className="field resize-y"
            rows={5}
            placeholder="For example: we answer the same questions on WhatsApp all day"
            required
          />
          <button type="submit" disabled={status === "sending"} className="btn btn-navy mt-6 w-full disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <p className="mt-4 text-[15px] text-slate">We use your details only to answer you.</p>
          <div role="status" aria-live="polite">
            {status === "sent" && (
              <p className="mt-4 bg-[#e3f3e8] px-4 py-3 font-medium text-[#14532d]">Thank you. Your message is with us and we will reply by email.</p>
            )}
            {status === "failed" && (
              <p className="mt-4 bg-[#fdeaea] px-4 py-3 font-medium text-[#8a1c1c]">
                Your message was not sent. Please try again, or write to{" "}
                <a className="break-all underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
