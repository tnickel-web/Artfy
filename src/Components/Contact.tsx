import React from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import ContactForm from "./ContactForm.tsx";
import type { IconType } from "react-icons";
import useReveal from "@/hooks/useReveal.ts";
import PersonalInformation from "@/utils/personal-information.ts";

interface Channel {
  label: string;
  value: string;
  href: string;
  icon: IconType;
  external?: boolean;
}

const channels: Channel[] = [
  {
    label: "Telefon",
    value: PersonalInformation.telefon,
    href: `tel:${PersonalInformation.telefon.replace(/ /g, "")}`,
    icon: FaPhoneAlt,
  },
  {
    label: "WhatsApp",
    value: PersonalInformation.telefon,
    href: `https://wa.me/${PersonalInformation.telefon.replace(/[ +]/g, "")}`,
    icon: FaWhatsapp,
    external: true,
  },
  {
    label: "E-Mail",
    value: PersonalInformation.email,
    href: `mailto:${PersonalInformation.email}`,
    icon: FaEnvelope,
  },
  {
    label: "Instagram",
    value: "@tamy.luga",
    href: PersonalInformation.instagram,
    icon: FaInstagram,
    external: true,
  },
  {
    label: "Facebook",
    value: "Tamyluga",
    href: PersonalInformation.facebook,
    icon: FaFacebookF,
    external: true,
  },
];

export default function Contact(): React.ReactElement {
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="contactForm"
      aria-labelledby="contact-title"
      className="relative py-24 sm:py-32"
    >
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_auto_minmax(0,7fr)] lg:gap-12">
          {/* Direkte Kanäle */}
          <div ref={leftRef} className="reveal">
            <p className="eyebrow">Kontakt</p>
            <h2
              id="contact-title"
              className="mt-5 text-5xl font-medium leading-[1.05] sm:text-6xl"
            >
              So erreichst du mich
            </h2>

            <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink transition duration-300 group-hover:bg-orange">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                        {label}
                      </span>
                      <span className="block truncate font-semibold">
                        {value}
                      </span>
                    </span>
                    <HiArrowUpRight
                      aria-hidden="true"
                      className="shrink-0 text-ink-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* „oder“-Trenner */}
          <div
            className="flex items-center gap-4 lg:flex-col"
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-ink/15 lg:h-auto lg:w-px" />
            <span className="font-display text-lg italic text-ink-muted">
              oder
            </span>
            <span className="h-px flex-1 bg-ink/15 lg:h-auto lg:w-px" />
          </div>

          {/* Formular */}
          <div
            ref={rightRef}
            className="reveal [transition-delay:120ms] lg:self-center"
          >
            <div className="rounded-[2rem] border border-ink/10 bg-white/70 p-6 shadow-[0_40px_80px_-50px_rgba(21,20,19,0.45)] backdrop-blur sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
