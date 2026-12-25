import NavBar from "./components/NavBar";
import Journey from "./journey/Journey";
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
        <Journey />
        <Industries />
        <Process />
        <Questions />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
