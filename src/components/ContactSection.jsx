import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactSection() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setSuccess(true);
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setError(err.text || "Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-section-gap px-container-padding bg-white" id="contact">
      <div className="max-w-[1440px] mx-auto border border-navy/10 grid grid-cols-1 lg:grid-cols-2">
        <div className="p-12 lg:p-24 bg-surface-bright border-b lg:border-b-0 lg:border-r border-navy/10">
          <h2 className="text-4xl lg:text-6xl font-black text-navy mb-10 uppercase leading-tight">Ready to transform <br />your business?</h2>
          <p className="text-on-surface-variant text-lg mb-16 font-medium leading-relaxed">Our experts are standing by to help you map out your next technological leap. Consultation is free, insight is priceless.</p>
          <div className="space-y-12">
            <div className="flex items-start gap-6 group">
              <div className="p-3 bg-navy text-white">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h4 className="font-black text-navy uppercase text-xs tracking-widest font-mono mb-2">Silicon Valley Headquarters</h4>
                <p className="text-on-surface-variant font-medium">100 Innovation Drive, Silicon Valley, CA 94025</p>
              </div>
            </div>
            <div className="flex items-start gap-6 group">
              <div className="p-3 bg-gold text-navy">
                <span className="material-symbols-outlined">alternate_email</span>
              </div>
              <div>
                <h4 className="font-black text-navy uppercase text-xs tracking-widest font-mono mb-2">Global Inquiries</h4>
                <p className="text-on-surface-variant font-medium">hello@kamora.tech</p>
              </div>
            </div>
          </div>
        </div>
        <div className="p-12 lg:p-24">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-2 border-b-2 border-navy/10 focus-within:border-gold transition-colors">
                <label className="text-[10px] font-black uppercase text-navy font-mono" htmlFor="name">Full Name</label>
                <input id="name" name="name" className="w-full bg-transparent py-4 outline-none font-medium placeholder:text-on-surface-variant/40" placeholder="John Doe" type="text" required />
              </div>
              <div className="space-y-2 border-b-2 border-navy/10 focus-within:border-gold transition-colors">
                <label className="text-[10px] font-black uppercase text-navy font-mono" htmlFor="email">Email Address</label>
                <input id="email" name="email" className="w-full bg-transparent py-4 outline-none font-medium placeholder:text-on-surface-variant/40" placeholder="john@company.com" type="email" required />
              </div>
            </div>
            <div className="space-y-2 border-b-2 border-navy/10 focus-within:border-gold transition-colors">
              <label className="text-[10px] font-black uppercase text-navy font-mono" htmlFor="service">Service of Interest</label>
              <select id="service" name="service" className="w-full bg-transparent py-4 outline-none font-medium appearance-none">
                <option value="AI Automation Solutions">AI Automation Solutions</option>
                <option value="Enterprise ERP Systems">Enterprise ERP Systems</option>
                <option value="Custom Web Application">Custom Web Application</option>
                <option value="Strategic Consultation">Strategic Consultation</option>
              </select>
            </div>
            <div className="space-y-2 border-b-2 border-navy/10 focus-within:border-gold transition-colors">
              <label className="text-[10px] font-black uppercase text-navy font-mono" htmlFor="message">How can we help?</label>
              <textarea id="message" name="message" className="w-full bg-transparent py-4 outline-none font-medium placeholder:text-on-surface-variant/40 resize-none" placeholder="Tell us about your project..." rows={4} required />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-navy text-white font-black py-6 hover:bg-gold transition-all uppercase tracking-[0.3em] text-xs disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? "SENDING..." : "SEND INQUIRY"}
            </button>
            {success && (
              <p className="text-green-700 bg-green-100 border border-green-300 px-6 py-4 text-sm font-medium uppercase tracking-wider">
                Thank you! We&apos;ll be in touch shortly.
              </p>
            )}
            {error && (
              <p className="text-red-700 bg-red-100 border border-red-300 px-6 py-4 text-sm font-medium uppercase tracking-wider">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
