import React from "react";
import { FaArrowRight } from "react-icons/fa";
import useReveal from "@/hooks/useReveal.ts";
import tammiImg from "/tammi.jpg";

export default function About(): React.ReactElement {
  const portraitRef = useReveal<HTMLDivElement>();
  const textRef = useReveal<HTMLDivElement>();
  const ctaRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="aboutMe"
      aria-labelledby="about-title"
      className="py-24 sm:py-32"
    >
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Porträt */}
        <div
          ref={portraitRef}
          className="reveal relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-orange"
          />
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-6 h-24 w-24 sm:-right-6 sm:h-28 sm:w-28 rounded-full bg-sun"
          />
          <img
            src={tammiImg}
            alt="Tamara Akova (Tammi) vor einer ihrer Wandmalereien"
            width={1366}
            height={2048}
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_35%] shadow-[0_40px_80px_-40px_rgba(21,20,19,0.6)]"
          />
          <p className="absolute -bottom-4 right-6 rounded-full bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-cream shadow-lg">
            Malermeisterin
          </p>
        </div>

        {/* Text */}
        <div ref={textRef} className="reveal lg:col-span-7">
          <p className="eyebrow">Über mich</p>
          <h2
            id="about-title"
            className="mt-5 text-6xl font-medium sm:text-7xl"
          >
            Moin!
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
            <p className="text-ink">
              Ich bin Tamara Akova (Tammi) und arbeite seit Ende 2024 als
              freiberufliche Künstlerin. Ich gestalte individuelle Wandmalereien
              und arbeite aktuell in Bremen und Umgebung, aber auch darüber
              hinaus. Meine Arbeiten entstehen direkt auf Wänden und Fassaden,
              innen sowie außen.
            </p>
            <p>
              Meine Ausbildung als Malermeisterin bildet die technische
              Grundlage für die Umsetzung meiner selbst entwickelten Motiv- und
              Farbkonzepte. Im Zentrum meiner Arbeit steht jedoch der
              künstlerische Entwurf und die individuelle Gestaltung des
              jeweiligen Ortes.
            </p>
          </div>
        </div>
      </div>

      {/* Bereit für Farbe? */}
      <div className="container-site mt-28 sm:mt-36">
        <div
          ref={ctaRef}
          className="reveal relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-cream sm:px-14 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-orange/90 blur-[2px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 right-24 -z-10 h-64 w-64 rounded-full bg-sun/90"
          />
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-medium sm:text-6xl">
                Bereit für <span className="italic text-sun">Farbe?</span>
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">
                Wenn du Interesse an einer künstlerischen Wandmalerei hast,
                tauschen wir uns unverbindlich über Ideen, Raum und
                Möglichkeiten aus. Auf dieser Basis entwickle ich ein
                individuelles Konzept und setze es direkt vor Ort um.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <a
                href="#contactForm"
                className="btn group bg-cream text-ink hover:-translate-y-0.5 hover:bg-sun"
              >
                Termin vereinbaren
                <FaArrowRight
                  aria-hidden="true"
                  className="text-xs transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
