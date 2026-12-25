import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL, LINKEDIN } from "../site";
import CallRequest from "./CallRequest";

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
  "Other / not sure yet",
];

export default function ContactSection() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const fields = Object.fromEntries(new FormData(formRef.current));
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        // The email template does not print the sender's address, so it is added to the message text.
        { ...fields, message: `${fields.message}\n\nClient's email address: ${fields.email}` },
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
    <section id="contact" className="scroll-mt-0 bg-navy text-white">
      <div className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-36">
        <div>
          <h2 className="section-title">Discuss your project with us</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#c9d5e3]">
            Tell us about your requirements and we will reply by email with a recommended approach. No technical details are needed.
          </p>
          <p className="mt-8 font-semibold">Email</p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block break-all py-2 text-lg text-gold underline underline-offset-4 hover:text-white"
          >
            {EMAIL}
          </a>
          <p className="mt-4">
            <a href={LINKEDIN} className="inline-block py-2 underline underline-offset-4 hover:text-gold">
              Kamora Technologies on LinkedIn
            </a>
          </p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="cut bg-white p-6 text-navy sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-semibold" htmlFor="name">
                Name
              </label>
              <input id="name" name="name" className="field" type="text" autoComplete="name" required />
            </div>
            <div>
              <label className="mb-1.5 block font-semibold" htmlFor="email">
                Email address
              </label>
              <input id="email" name="email" className="field" type="email" autoComplete="email" required />
            </div>
          </div>
          <label className="mb-1.5 mt-5 block font-semibold" htmlFor="service">
            Service required
          </label>
          <select id="service" name="service" className="field" defaultValue="Other / not sure yet">
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <label className="mb-1.5 mt-5 block font-semibold" htmlFor="message">
            Project details
          </label>
          <textarea
            id="message"
            name="message"
            className="field resize-y"
            rows={5}
            placeholder="Please describe your requirements or the process you would like to improve"
            required
          />
          <button type="submit" disabled={status === "sending"} className="btn btn-navy mt-6 w-full disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending..." : "Send enquiry"}
          </button>
          <p className="mt-4 text-[15px] text-slate">Your details are used only to respond to your enquiry.</p>
          <div role="status" aria-live="polite">
            {status === "sent" && (
              <p className="mt-4 bg-[#e3f3e8] px-4 py-3 font-medium text-[#14532d]">Thank you for your enquiry. We have received your message and will reply by email.</p>
            )}
            {status === "failed" && (
              <p className="mt-4 bg-[#fdeaea] px-4 py-3 font-medium text-[#8a1c1c]">
                Your message could not be sent. Please try again or contact us at{" "}
                <a className="break-all underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
      <CallRequest />
    </section>
  );
}
