import emailjs from "@emailjs/browser";
import React, { useEffect } from "react";
import About from "@/Components/About.tsx";
import Contact from "@/Components/Contact.tsx";
import Footer from "@/Components/Footer.tsx";
import Gallery from "@/Components/Gallery.tsx";
import Hero from "@/Components/Hero.tsx";
import InfoBar from "@/Components/InfoBar.tsx";
import SiteHeader from "@/Components/SiteHeader.tsx";

function App(): React.ReactElement {
  useEffect(() => {
    emailjs.init({ publicKey: import.meta.env.VITE_PUBLIC_KEY });
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Zum Inhalt springen
      </a>
      <InfoBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
