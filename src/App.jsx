import { useEffect } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesGrid from "./components/ServicesGrid";
import WhyChooseUs from "./components/WhyChooseUs";
import ProcessTimeline from "./components/ProcessTimeline";
import IndustriesSection from "./components/IndustriesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const buttons = document.querySelectorAll("button");
    const magneticHandler = (e) => {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const deltaX = (x - centerX) * 0.15;
      const deltaY = (y - centerY) * 0.15;
      btn.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
    };
    const magneticReset = (e) => {
      e.currentTarget.style.transform = "translate(0, 0) scale(1)";
    };

    buttons.forEach((btn) => {
      btn.addEventListener("mousemove", magneticHandler);
      btn.addEventListener("mouseleave", magneticReset);
    });

    return () => {
      observer.disconnect();
      buttons.forEach((btn) => {
        btn.removeEventListener("mousemove", magneticHandler);
        btn.removeEventListener("mouseleave", magneticReset);
      });
    };
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesGrid />
        <WhyChooseUs />
        <ProcessTimeline />
        <IndustriesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
