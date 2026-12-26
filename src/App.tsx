import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import Birthdays from "./components/Birthdays";
import Corporate from "./components/Corporate";
import Gallery from "./components/Gallery";
import Partners from "./components/Partners";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <MenuSection />
        <Birthdays />
        <Corporate />
        <Gallery />
        <Partners />
        <LocationSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
