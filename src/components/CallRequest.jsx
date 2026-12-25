import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL } from "../site";

/** A visitor leaves a phone number. It arrives by email, like the enquiries. */
export default function CallRequest() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const { name, phone, time } = Object.fromEntries(new FormData(formRef.current));
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { name, email: EMAIL, service: "Request a call", message: `Please call back.\nPhone: ${phone}\nGood time to call: ${time}` },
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
    <div id="call" className="wrap scroll-mt-20 pb-24 lg:pb-32">
      <div className="grid gap-8 border-t border-white/20 pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight">Request a call</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#c9d5e3]">
            If you prefer to speak with us, please leave your number and a suitable time. We will call you back.
          </p>
        </div>
        <form ref={formRef} onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-semibold" htmlFor="call-name">Name</label>
            <input id="call-name" name="name" className="field text-navy" type="text" autoComplete="name" maxLength={100} required />
          </div>
          <div>
            <label className="mb-1.5 block font-semibold" htmlFor="call-phone">Phone number with country code</label>
            <input id="call-phone" name="phone" className="field text-navy" type="tel" autoComplete="tel" pattern="\+?[0-9 \(\)\-]{8,25}" title="Please enter a valid phone number" required />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block font-semibold" htmlFor="call-time">Suitable time and your time zone</label>
            <input id="call-time" name="time" className="field text-navy" type="text" maxLength={120} placeholder="For example: weekdays after 3 PM, UK time" required />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
              {status === "sending" ? "Sending..." : "Request a call"}
            </button>
            <p className="mt-4 text-[15px] text-[#c9d5e3]">Your details are used only to call you back.</p>
            <div role="status" aria-live="polite">
              {status === "sent" && <p className="mt-4 bg-[#e3f3e8] px-4 py-3 font-medium text-[#14532d]">Thank you. We have received your request and will call you back.</p>}
              {status === "failed" && (
                <p className="mt-4 bg-[#fdeaea] px-4 py-3 font-medium text-[#8a1c1c]">
                  Your request could not be sent. Please try again or contact us at{" "}
                  <a className="break-all underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
