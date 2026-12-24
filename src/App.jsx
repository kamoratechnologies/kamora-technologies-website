import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Process from "./components/Process";
import Questions from "./components/Questions";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <NavBar />
      <main id="top">
        <Hero />
        <Services />
        <Industries />
        <Process />
        <Questions />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
