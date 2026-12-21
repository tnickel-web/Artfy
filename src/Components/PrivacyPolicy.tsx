import React from "react";
import PersonalInformation from "@/utils/personal-information.ts";

/** Datum der letzten inhaltlichen Änderung – bei jeder Anpassung aktualisieren. */
const LAST_UPDATED = "Dezember 2026";

/**
 * Datenschutzerklärung nach Art. 13 DSGVO.
 * Grundlage: Hosting über GitHub Pages, Kontaktformular über EmailJS,
 * keine Cookies, kein Tracking, selbst gehostete Schriften.
 */
export default function PrivacyPolicy(): React.ReactElement {
  return (
    <article className="container-site max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Rechtliches</p>
      <h1 className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
        Datenschutzerklärung
      </h1>
      <p className="mt-4 text-ink-muted">Stand: {LAST_UPDATED}</p>

      <div className="mt-12 space-y-12 leading-relaxed text-ink-soft">
        <Section title="1. Auf einen Blick">
          <p>
            Diese Website kommt ohne Cookies, ohne Analyse- oder Tracking-Tools
            und ohne eingebettete Inhalte von Drittanbietern aus.
            Personenbezogene Daten werden nur verarbeitet, soweit das für den
            Betrieb der Website technisch nötig ist oder wenn du mich über das
            Kontaktformular, per E-Mail, Telefon oder WhatsApp kontaktierst. Im
            Folgenden erfährst du, welche Daten das sind, wofür sie verwendet
            werden und welche Rechte du hast.
          </p>
        </Section>

        <Section title="2. Verantwortliche">
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          </p>
          <address className="not-italic">
            Tamara Akova
            <br />
            Bremer Kunst Werke
            <br />
            Hastedter Osterdeich 250
            <br />
            28207 Bremen, Deutschland
            <br />
            Telefon:{" "}
            <a
              className="link"
              href={`tel:${PersonalInformation.telefon.replace(/ /g, "")}`}
            >
              {PersonalInformation.telefon}
            </a>
            <br />
            E-Mail:{" "}
            <a className="link" href={`mailto:${PersonalInformation.email}`}>
              {PersonalInformation.email}
            </a>
          </address>
          <p>
            Ein Datenschutzbeauftragter ist nicht benannt, da die gesetzlichen
            Voraussetzungen dafür nicht vorliegen.
          </p>
        </Section>

        <Section title="3. Hosting und Server-Logfiles">
          <p>
            Diese Website wird über <strong>GitHub Pages</strong>{" "}
            bereitgestellt, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr.
            Street, San Francisco, CA 94107, USA. Beim Aufruf der Website erhebt
            GitHub automatisch Informationen, die dein Browser übermittelt
            (sogenannte Server-Logfiles), insbesondere:
          </p>
          <ul className="list">
            <li>IP-Adresse</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>aufgerufene Seite bzw. Datei</li>
            <li>zuvor besuchte Seite (Referrer-URL)</li>
            <li>Browsertyp, Browserversion und Betriebssystem</li>
          </ul>
          <p>
            Diese Daten sind technisch erforderlich, um die Website auszuliefern
            und ihre Sicherheit und Stabilität zu gewährleisten, etwa zur Abwehr
            von Angriffen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das
            berechtigte Interesse liegt in einer sicheren und funktionsfähigen
            Website. Eine Zusammenführung mit anderen Daten findet nicht statt.
          </p>
          <p>
            Dabei können Daten in die USA übermittelt werden. GitHub ist nach
            dem EU-U.S. Data Privacy Framework zertifiziert; für diese
            Übermittlung liegt damit ein Angemessenheitsbeschluss der
            EU-Kommission vor (Art. 45 DSGVO). Ergänzend stützt sich GitHub auf
            die Standardvertragsklauseln der EU-Kommission. Weitere
            Informationen findest du in der{" "}
            <ExternalLink href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
              Datenschutzerklärung von GitHub
            </ExternalLink>
            .
          </p>
        </Section>

        <Section title="4. Verschlüsselung">
          <p>
            Diese Website wird ausschließlich über eine verschlüsselte
            HTTPS-Verbindung ausgeliefert. Auch die Daten aus dem
            Kontaktformular werden verschlüsselt übertragen. Eine verschlüsselte
            Verbindung erkennst du am Schloss-Symbol in der Adresszeile deines
            Browsers.
          </p>
        </Section>

        <Section title="5. Kontaktformular (EmailJS)">
          <p>
            Wenn du mir über das Kontaktformular schreibst, verarbeite ich die
            Angaben, die du dort machst: deinen <strong>Namen</strong>, deine{" "}
            <strong>Telefonnummer</strong> und/oder{" "}
            <strong>E-Mail-Adresse</strong> sowie die{" "}
            <strong>Beschreibung deiner Idee</strong>. Name und Idee sind
            Pflichtangaben; außerdem brauche ich eine Telefonnummer oder eine
            E-Mail-Adresse, um dir antworten zu können. Ohne diese Angaben kann
            ich deine Anfrage nicht bearbeiten.
          </p>
          <p>
            Die Daten verwende ich ausschließlich, um deine Anfrage zu
            beantworten und gegebenenfalls ein Angebot zu erstellen.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit deine Anfrage
            auf einen Auftrag abzielt, und im Übrigen deine Einwilligung nach
            Art. 6 Abs. 1 lit. a DSGVO, die du über das Kontrollkästchen im
            Formular erteilst. Die Einwilligung kannst du jederzeit mit Wirkung
            für die Zukunft widerrufen, zum Beispiel per E-Mail.
          </p>
          <p>
            Für den Versand nutze ich den Dienst <strong>EmailJS</strong> der
            EmailJS Pte. Ltd. (Singapur). Beim Absenden überträgt dein Browser
            die Formulardaten direkt an EmailJS; EmailJS erzeugt daraus eine
            E-Mail und stellt sie an mein Postfach zu. Dabei verarbeitet EmailJS
            auch technische Daten wie deine IP-Adresse, die laut EmailJS nur
            vorübergehend zur Missbrauchs- und Betrugsabwehr gespeichert wird,
            sowie einen Verlauf der versendeten Nachrichten im EmailJS-Konto.
          </p>
          <p>
            Die Server von EmailJS stehen in den <strong>USA</strong> und werden
            von Amazon Web Services betrieben; als weitere Dienstleister setzt
            EmailJS unter anderem Cloudflare, Redis, Zendesk und Sentry ein. Für
            die USA und Singapur gibt es keinen Angemessenheitsbeschluss, der
            diese Übermittlung abdeckt. Ich habe mit EmailJS einen Vertrag zur
            Auftragsverarbeitung geschlossen, der die Standardvertragsklauseln
            der EU-Kommission einbezieht (Art. 28 und Art. 46 Abs. 2 lit. c
            DSGVO). Trotzdem kann nicht ausgeschlossen werden, dass US-Behörden
            auf die Daten zugreifen. Wenn du das nicht möchtest, schreib mir
            einfach direkt per E-Mail oder ruf mich an. Details findest du in
            der{" "}
            <ExternalLink href="https://www.emailjs.com/legal/privacy-policy/">
              Datenschutzerklärung von EmailJS
            </ExternalLink>
            .
          </p>
          <p>
            Zum Schutz vor Spam enthält das Formular ein für Menschen
            unsichtbares Feld und prüft, wie schnell es abgeschickt wird. Dabei
            werden keine zusätzlichen Daten gespeichert.
          </p>
        </Section>

        <Section title="6. Kontakt per E-Mail, Telefon und WhatsApp">
          <p>
            Wenn du mich per E-Mail oder Telefon kontaktierst, verarbeite ich
            deine Angaben (zum Beispiel Name, Kontaktdaten und Inhalt deiner
            Nachricht), um dein Anliegen zu bearbeiten. Rechtsgrundlage ist Art.
            6 Abs. 1 lit. b DSGVO bei Anfragen zu einem Auftrag, ansonsten Art.
            6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in der
            Beantwortung deiner Anfrage.
          </p>
          <p>
            Der Link „WhatsApp“ öffnet den Messenger der WhatsApp Ireland
            Limited (Meta). Erst wenn du mir dort schreibst, werden Daten an
            WhatsApp übermittelt; dafür gilt die{" "}
            <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">
              Datenschutzrichtlinie von WhatsApp
            </ExternalLink>
            . Wenn du das nicht möchtest, nutze bitte einen der anderen
            Kontaktwege.
          </p>
        </Section>

        <Section title="7. Links zu Instagram und Facebook">
          <p>
            Auf dieser Website befinden sich lediglich Links zu meinen Profilen
            bei Instagram und Facebook (Meta Platforms Ireland Limited). Es sind
            keine Plugins oder eingebetteten Inhalte eingebunden: Beim Besuch
            dieser Website werden keine Daten an Meta übertragen. Erst wenn du
            einen der Links anklickst, gelangst du auf die jeweilige Plattform,
            für die deren eigene Datenschutzbestimmungen gelten.
          </p>
        </Section>

        <Section title="8. Cookies, Tracking und Schriftarten">
          <p>
            Diese Website setzt <strong>keine Cookies</strong> und verwendet
            keine Analyse- oder Werbedienste. Die Schriftarten sind lokal auf
            dem Webserver gespeichert; beim Aufruf der Website wird keine
            Verbindung zu Google Fonts oder anderen Schriftanbietern aufgebaut.
          </p>
        </Section>

        <Section title="9. Speicherdauer">
          <p>
            Anfragen lösche ich, sobald sie abschließend bearbeitet sind und
            keine Rückfragen mehr zu erwarten sind. Kommt ein Auftrag zustande,
            bewahre ich die zugehörige Korrespondenz so lange auf, wie es
            gesetzliche Aufbewahrungspflichten verlangen (in der Regel sechs
            Jahre für Geschäftsbriefe und zehn Jahre für Buchungsbelege nach §
            147 AO und § 257 HGB). Zu Daten bei EmailJS und GitHub siehe
            Abschnitte 3 und 5.
          </p>
        </Section>

        <Section title="10. Deine Rechte">
          <p>Du hast gegenüber mir jederzeit das Recht auf:</p>
          <ul className="list">
            <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
            <li>Löschung deiner Daten (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>
              Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft
              (Art. 7 Abs. 3 DSGVO)
            </li>
          </ul>
          <div className="rounded-2xl border border-ink/15 bg-paper p-6">
            <h3 className="font-sans text-base font-bold text-ink">
              Widerspruchsrecht nach Art. 21 DSGVO
            </h3>
            <p className="mt-2">
              Soweit ich Daten auf Grundlage berechtigter Interessen (Art. 6
              Abs. 1 lit. f DSGVO) verarbeite, kannst du dieser Verarbeitung aus
              Gründen, die sich aus deiner besonderen Situation ergeben,
              jederzeit widersprechen. Ich verarbeite die Daten dann nicht mehr,
              es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen,
              die deine Interessen überwiegen, oder die Verarbeitung dient der
              Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
            </p>
          </div>
          <p>
            Für all das genügt eine formlose Nachricht an{" "}
            <a className="link" href={`mailto:${PersonalInformation.email}`}>
              {PersonalInformation.email}
            </a>
            .
          </p>
          <p>
            Außerdem hast du das Recht, dich bei einer
            Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO).
            Zuständig ist:
          </p>
          <address className="not-italic">
            Die Landesbeauftragte für Datenschutz und Informationsfreiheit der
            Freien Hansestadt Bremen
            <br />
            Georgstraße 122–124, 27570 Bremerhaven
            <br />
            E-Mail:{" "}
            <a className="link" href="mailto:office@datenschutz.bremen.de">
              office@datenschutz.bremen.de
            </a>
          </address>
        </Section>

        <Section title="11. Keine automatisierten Entscheidungen">
          <p>
            Es findet keine automatisierte Entscheidungsfindung einschließlich
            Profiling im Sinne von Art. 22 DSGVO statt.
          </p>
        </Section>

        <Section title="12. Änderungen">
          <p>
            Ich passe diese Datenschutzerklärung an, wenn sich die Website oder
            die eingesetzten Dienste ändern. Es gilt jeweils die hier
            veröffentlichte Fassung.
          </p>
        </Section>
      </div>
    </article>
  );
}

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement => (
  <section className="space-y-4">
    <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
      {title}
    </h2>
    {children}
  </section>
);

const ExternalLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}): React.ReactElement => (
  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
