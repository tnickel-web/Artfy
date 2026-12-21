import emailjs from "@emailjs/browser";
import React, { useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaArrowRight } from "react-icons/fa";
import type { FormEvent } from "react";
import PersonalInformation from "@/utils/personal-information.ts";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  idea: string;
}

const initialValues: FormValues = { name: "", phone: "", email: "", idea: "" };

const MIN_FILL_TIME_MS = 3000;
const HONEYPOT_FIELD = "website";

const toastStyle = {
  background: "#FEFDF8",
  color: "#151413",
  border: "1px solid rgba(21,20,19,0.12)",
  borderRadius: "1rem",
  padding: "0.9rem 1.1rem",
  boxShadow: "0 20px 40px -20px rgba(21,20,19,0.35)",
};

const ContactForm = (): React.ReactElement => {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [isChecked, setIsChecked] = useState(false);
  const [formError, setFormError] = useState("");
  // Welche Felder der aktuelle Fehler betrifft (für aria-invalid)
  const [errorTarget, setErrorTarget] = useState<"consent" | "contact" | null>(
    null,
  );
  const [isSending, setIsSending] = useState(false);
  const [renderedAt] = useState(() => Date.now());

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const isBot =
      Boolean(
        (
          formRef.current?.elements.namedItem(
            HONEYPOT_FIELD,
          ) as HTMLInputElement | null
        )?.value,
      ) || Date.now() - renderedAt < MIN_FILL_TIME_MS;
    if (isBot) {
      // Kein Hinweis an Bots: so tun, als wäre alles gesendet
      toast.success("Email wurde versendet!", { style: toastStyle });
      setValues(initialValues);
      setIsChecked(false);
      return;
    }

    if (!values.name.trim() || !values.idea.trim()) {
      setFormError("Bitte Name und Idee ausfüllen.");
      setErrorTarget(null);
      return;
    }
    if (!isChecked) {
      setFormError("Bitte stimmen Sie der Datenverarbeitung zu.");
      setErrorTarget("consent");
      return;
    }
    if (!values.phone.trim() && !values.email.trim()) {
      setFormError(
        "Es muss entweder eine Email oder Telefonnummer angegeben werden",
      );
      setErrorTarget("contact");
      return;
    }
    if (!formRef.current) {
      return;
    }

    setFormError("");
    setErrorTarget(null);
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_OPTIONS,
      )
      .then(
        () => {
          toast.success("Email wurde versendet!", {
            style: toastStyle,
            duration: 5000,
          });
          setValues(initialValues);
          setIsChecked(false);
        },
        () => {
          toast.error(
            `Email konnte nicht versendet werden! Schick mir doch direkt eine Email an ${PersonalInformation.email}.`,
            { style: toastStyle, duration: 10000 },
          );
        },
      )
      .finally(() => setIsSending(false));
  };

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="grid gap-4 sm:grid-cols-2"
      >
        {/* Honeypot: für Menschen unsichtbar und nicht per Tab erreichbar */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor={HONEYPOT_FIELD}>Website</label>
          <input
            id={HONEYPOT_FIELD}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
        <Field
          label="Name"
          name="name"
          value={values.name}
          onChange={handleInputChange}
          required
          autoComplete="name"
          maxLength={100}
        />
        <Field
          label="Telefonnummer"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleInputChange}
          autoComplete="tel"
          maxLength={30}
          invalid={errorTarget === "contact"}
        />
        <div className="sm:col-span-2">
          <Field
            label="E-Mail"
            name="email"
            type="email"
            value={values.email}
            onChange={handleInputChange}
            autoComplete="email"
            maxLength={254}
            invalid={errorTarget === "contact"}
          />
        </div>

        <div className="relative sm:col-span-2">
          <textarea
            id="idea"
            name="idea"
            value={values.idea}
            onChange={handleInputChange}
            placeholder="Idee"
            required
            rows={5}
            maxLength={2000}
            aria-describedby="idea-count"
            className="field peer min-h-[9rem] resize-y"
          />
          <label htmlFor="idea" className="field-label">
            Idee
          </label>
          <span
            id="idea-count"
            className="pointer-events-none absolute bottom-3 right-4 text-xs tabular-nums text-ink-muted"
          >
            {values.idea.length} / 2000
          </span>
        </div>

        <label
          htmlFor="dataProcessing"
          className="flex cursor-pointer items-start gap-3 pt-2 text-sm leading-relaxed text-ink-soft sm:col-span-2"
        >
          <input
            type="checkbox"
            id="dataProcessing"
            checked={isChecked}
            aria-invalid={errorTarget === "consent" || undefined}
            aria-describedby={
              errorTarget === "consent" ? "form-error" : undefined
            }
            onChange={() => setIsChecked((v) => !v)}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-ink/30 accent-[#151413]"
          />
          <span>
            Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung
            meiner Anfrage verarbeitet und übermittelt werden. Mehr dazu in der{" "}
            <a href="/datenschutz/" target="_blank" className="link">
              Datenschutzerklärung
            </a>
            .
          </span>
        </label>

        {formError && (
          <p
            id="form-error"
            role="alert"
            className="rounded-xl border border-ember/30 bg-ember/5 px-4 py-3 text-sm font-medium text-[#B3141F] sm:col-span-2"
          >
            {formError}
          </p>
        )}

        <div className="pt-2 sm:col-span-2">
          <button
            type="submit"
            disabled={isSending}
            className="btn-primary group w-full sm:w-auto"
          >
            {isSending ? "Wird gesendet …" : "Absenden"}
            <FaArrowRight
              aria-hidden="true"
              className="text-xs transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </form>
      <Toaster position="bottom-center" />
    </>
  );
};

const Field = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  autoComplete,
  invalid = false,
  maxLength,
}: {
  label: string;
  name: keyof FormValues;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
  invalid?: boolean;
  maxLength?: number;
}): React.ReactElement => (
  <div className="relative">
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={label}
      required={required}
      autoComplete={autoComplete}
      maxLength={maxLength}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? "form-error" : undefined}
      className="field peer"
    />
    <label htmlFor={name} className="field-label">
      {label}
    </label>
  </div>
);

export default ContactForm;
