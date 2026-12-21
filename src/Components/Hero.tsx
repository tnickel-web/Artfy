import React from "react";
import { FaArrowRight } from "react-icons/fa";
import backgroundImage from "@/assets/bg-new.jpg";
import spaceImg from "@/assets/gallery/thumb/space.webp";
import squidImg from "@/assets/gallery/thumb/squid.webp";
import sunflowerImg from "@/assets/gallery/thumb/sunflower2.webp";
import leafLogo from "@/assets/logo-leaf.webp";
import titelUnterImg from "/titel_unter_alt.png";

export default function Hero(): React.ReactElement {
  return (
    <section
      id="top"
      className="relative isolate -mt-[4.5rem] overflow-hidden"
      aria-labelledby="hero-title"
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        fetchPriority="high"
        className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[55%_50%] lg:w-auto lg:min-w-full lg:max-w-none lg:object-right-top"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-cream/40 via-transparent to-cream"
      />

      <div className="container-site grid min-h-[100svh] items-center gap-14 pb-20 pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        {/* Text */}
        <div className="animate-fade-up lg:col-span-7">
          <p className="eyebrow">Wandmalerei · Bremen</p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.4rem,4.6vw,4.4rem)] hyphens-auto sm:hyphens-none font-medium leading-[1.02] text-ink"
          >
            Wandmalerei,{" "}
            <span className="relative inline-block italic">
              <span className="relative z-10">Murals</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.06em] bottom-[0.1em] h-[0.3em] -rotate-1 rounded-full bg-sun/80"
              />
            </span>{" "}
            &amp; Fassadengestaltung
          </h1>

          <p className="mt-6 text-xl text-ink-soft">
            von <span className="font-display text-2xl italic">Tamy Luga</span>
          </p>

          <img
            src={titelUnterImg}
            width={1920}
            height={315}
            alt="Bereit, für kreative Wände?"
            className="mt-10 w-full max-w-[26rem] -rotate-1"
          />

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#galerie" className="btn-primary group">
              Galerie ansehen
              <FaArrowRight
                aria-hidden="true"
                className="text-xs transition-transform group-hover:translate-x-1"
              />
            </a>
            <a href="#kontakt" className="btn-ghost bg-cream/60">
              Termin vereinbaren
            </a>
          </div>
        </div>

        {/* Bildcollage */}
        <div
          className="relative mx-auto aspect-[5/5.4] w-full max-w-[34rem] animate-fade-up [animation-delay:150ms] lg:col-span-5 lg:max-w-none"
          aria-hidden="true"
        >
          <div className="absolute right-[6%] top-[6%] h-[70%] w-[70%] rounded-full bg-sun/30 blur-3xl" />

          <figure className="absolute left-[2%] top-[4%] w-[52%] -rotate-3 overflow-hidden rounded-[1.75rem] border-[6px] border-cream bg-paper shadow-[0_30px_60px_-25px_rgba(21,20,19,0.45)] transition duration-700 hover:rotate-0">
            <img
              src={squidImg}
              alt=""
              width={800}
              height={1200}
              className="aspect-[3/4] w-full object-cover"
            />
          </figure>

          <figure className="absolute right-[2%] top-0 w-[44%] rotate-3 overflow-hidden rounded-[1.75rem] border-[6px] border-cream bg-paper shadow-[0_30px_60px_-25px_rgba(21,20,19,0.45)] transition duration-700 hover:rotate-0">
            <img
              src={sunflowerImg}
              alt=""
              width={800}
              height={1067}
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>

          <figure className="absolute bottom-[2%] right-[8%] w-[50%] -rotate-1 overflow-hidden rounded-[1.75rem] border-[6px] border-cream bg-paper shadow-[0_30px_60px_-25px_rgba(21,20,19,0.45)] transition duration-700 hover:rotate-0">
            <img
              src={spaceImg}
              alt=""
              width={800}
              height={1067}
              className="aspect-[4/3] w-full object-cover object-[50%_40%]"
            />
          </figure>

          <div className="absolute bottom-[10%] left-[6%] grid h-32 w-32 place-items-center rounded-full bg-cream shadow-[0_20px_40px_-20px_rgba(21,20,19,0.5)] sm:h-40 sm:w-40">
            <img
              src={leafLogo}
              alt=""
              width={128}
              height={114}
              className="h-20 w-20 object-contain sm:h-28 sm:w-28"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
