import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WHATSAPP_DEFAULT_LINK } from "@/lib/whatsapp";
import styles from "./home.module.css";
import { ArrowIcon, CheckMark, Cta, HomeContainer, InlineLink, SectionHeading } from "./primitives";

/* ------------------------------------------------------------------ */
/* A – OSCam iCam erklärt                                              */
/* ------------------------------------------------------------------ */

export function ExplainedSection() {
  return (
    <section id="oscam-icam" aria-labelledby="oscam-icam-title" className="scroll-mt-24 py-20 sm:py-28">
      <HomeContainer className="grid [&>*]:min-w-0 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <ScrollReveal>
          <SectionHeading
            id="oscam-icam-title"
            eyebrow="OSCam iCam erklärt"
            index="01"
            title="OSCam iCam erklärt: zwei Begriffe, ein Zusammenspiel"
          />
          <div className={`mt-8 text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose}`}>
            <p>
              <strong className="font-semibold text-white">OSCam</strong> – kurz für „Open Source Conditional Access
              Module“ – ist eine Softcam, die direkt auf Ihrem Linux-Receiver läuft. Sie verwaltet Kartenleser, Reader
              und Clients und übergibt die Entschlüsselungsinformationen über das DVB-API an das Betriebssystem
              Enigma2. Weil OSCam quelloffen ist und seit vielen Jahren von einer aktiven Community weiterentwickelt
              wird, gehört sie heute zu den am weitesten verbreiteten Softcams überhaupt.
            </p>
            <p>
              <strong className="font-semibold text-white">iCam</strong> ist dagegen keine eigene Software. Der Begriff
              bezeichnet eine Erweiterung, die in bestimmten OSCam-Builds enthalten ist. Sie ergänzt das klassische
              Verfahren um einen Stream-Relay-Mechanismus, den einige Programmanbieter einsetzen. Wer von „OSCam iCam“
              spricht, meint also eine OSCam-Version mit aktivierter iCam-Unterstützung und der dazu passenden
              Konfiguration.
            </p>
            <p>
              Für Sie als Nutzer heißt das: Ohne ein funktionierendes OSCam-Grundsetup gibt es kein iCam. Erst wenn
              Version, Image und Konfigurationsdateien zusammenpassen, arbeitet das System stabil. Genau hier setzt
              die Arbeit eines OSCam iCam Anbieters an: prüfen, ob diese Bausteine zusammenpassen, und bei einer
              sauberen Einrichtung unterstützen. Ausführliche
              Hintergründe finden Sie in unseren Ratgebern zu <InlineLink href="/oscam">OSCam</InlineLink> und zu{" "}
              <InlineLink href="/icam">iCam auf Enigma2</InlineLink>.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={2}>
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111113]">
            <div className="grid grid-cols-[0.9fr_1fr_1fr] border-b border-white/[0.06] bg-white/[0.02] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b8b94]">
              <span />
              <span className="text-[#e6cf9a]">OSCam</span>
              <span className="text-[#e6cf9a]">iCam</span>
            </div>
            <dl className="divide-y divide-white/[0.06] text-[13px] sm:text-sm">
              {[
                ["Art", "Eigenständige Softcam", "Erweiterung in OSCam-Builds"],
                ["Rolle", "Reader, Clients, DVB-API", "Zusätzliches Stream-Relay"],
                ["Lizenz", "Open Source (GPL)", "Teil ausgewählter Builds"],
                ["Voraussetzung", "Enigma2-Image + Binary", "iCam-fähige OSCam-Version"],
                ["Steuerung", "WebIF, Konfig-Dateien", "Eigene WebIF-Einstellungen"],
              ].map(([k, a, b]) => (
                <div key={k} className="grid grid-cols-[0.9fr_1fr_1fr] gap-3 px-5 py-4">
                  <dt className="font-medium text-[#8b8b94]">{k}</dt>
                  <dd className="text-white">{a}</dd>
                  <dd className="text-white">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08]">
            <div className="relative aspect-[3/2]">
              <Image
                src="/images/Blog/OSCam und iCam Die wichtigsten Unterschiede/oscam-und-icam-unterschiede-architektur-diagramm-satellit-stream-relay-erklaert.webp"
                alt="Architektur-Diagramm: Zusammenspiel von OSCam, iCam-Stream-Relay und Enigma2-Receiver"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-cover"
              />
            </div>
            <figcaption className="bg-[#111113] px-5 py-3 text-xs text-[#8b8b94]">
              Schematische Darstellung: Satellitensignal, Softcam und Stream-Relay im Zusammenspiel.
            </figcaption>
          </figure>
        </ScrollReveal>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* B – OSCam Anbieter                                                   */
/* ------------------------------------------------------------------ */

const providerCriteria = [
  {
    title: "Kompatibilität",
    text: "Welche Receiver-Familien, Images und Prozessorarchitekturen werden konkret unterstützt? Eine klare Antwort darauf spart später viel Fehlersuche.",
  },
  {
    title: "Konfiguration",
    text: "Ein guter Anbieter erklärt, welche Dateien angepasst werden – oscam.conf, oscam.server, oscam.user – und warum.",
  },
  {
    title: "Transparenz",
    text: "Leistungsumfang, Laufzeiten und Grenzen des Service sollten vor einer Entscheidung schriftlich und verständlich vorliegen.",
  },
  {
    title: "Support",
    text: "Erreichbarkeit, Sprache und Reaktionsweg zählen. Deutschsprachige Hilfe, die Logdateien lesen kann, ist Gold wert.",
  },
];

export function ProviderSection() {
  return (
    <section
      id="oscam-anbieter"
      aria-labelledby="oscam-anbieter-title"
      className="scroll-mt-24 border-y border-white/[0.06] bg-[#0e0e10] py-20 sm:py-28"
    >
      <HomeContainer>
        <ScrollReveal className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="oscam-anbieter-title"
            eyebrow="OSCam Anbieter"
            index="02"
            title="Den richtigen OSCam Anbieter erkennen – vier Kriterien, die wirklich zählen"
          />
          <div className={`text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose} lg:pt-12`}>
            <p>
              Wer nach einem OSCam Anbieter sucht, findet unzählige Angebote – aber nur wenige, die technisch sauber
              erklären, was sie tun. Ein seriöser Partner versteht Ihren Receiver, kennt die Eigenheiten der
              verschiedenen Images und kann begründen, warum eine bestimmte Konfiguration sinnvoll ist. Das gilt für
              einen reinen OSCam Anbieter genauso wie für einen iCam Anbieter, der zusätzlich die iCam-Unterstützung
              einrichtet.
            </p>
            <p>
              Wichtig ist auch ein realistischer Blick auf die Rechtslage: Der Empfang verschlüsselter
              Pay-TV-Programme setzt immer ein eigenes, gültiges Abonnement beim jeweiligen Programmanbieter voraus.
              Was wir als OSCam iCam Anbieter leisten, ist Information, Einrichtung und technischer Support –
              Umfang, Pakete und Preise finden Sie unter{" "}
              <InlineLink href="/oscam-icam-kaufen">OSCam iCam kaufen</InlineLink>.
            </p>
          </div>
        </ScrollReveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {providerCriteria.map((c, i) => (
            <li key={c.title} className="flex flex-col bg-[#111113] p-7">
              <span className={`${styles.display} text-3xl text-[#c9a961]/80`}>0{i + 1}</span>
              <h3 className="mt-5 text-base font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">{c.text}</p>
            </li>
          ))}
        </ol>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* C – OSCam Subscription                                               */
/* ------------------------------------------------------------------ */

export function SubscriptionSection() {
  return (
    <section id="oscam-subscription" aria-labelledby="oscam-subscription-title" className="scroll-mt-24 py-20 sm:py-28">
      <HomeContainer className="grid [&>*]:min-w-0 gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <ScrollReveal>
          <SectionHeading
            id="oscam-subscription-title"
            eyebrow="OSCam Subscription"
            index="03"
            title="OSCam Subscription: was ein laufender Service umfassen sollte"
          />
          <div className={`mt-8 text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose}`}>
            <p>
              Der Begriff OSCam Subscription wird oft missverstanden. Die Software selbst ist frei verfügbar und
              kostet nichts. Eine Subscription beschreibt deshalb in der Regel einen zeitlich begrenzten Service rund
              um OSCam: Einrichtung, Pflege der Konfiguration, Hilfe bei Updates und Ansprechpartner bei Störungen.
            </p>
            <p>
              Bezahlt wird also nicht das Programm, sondern Zeit und Fachwissen. Lassen Sie sich daher genau zeigen, welche Leistungen enthalten
              sind, für welche Receiver der Service gilt und wie Sie im Problemfall Unterstützung erhalten.
            </p>
            <p>
              Und noch einmal ausdrücklich: Ein OSCam-Service ersetzt kein Programmabonnement. Verschlüsselte Sender
              dürfen nur mit einer rechtmäßig erworbenen Berechtigung des jeweiligen Anbieters empfangen werden.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={2} className="flex flex-col gap-5">
          <div className="rounded-3xl border border-[#c9a961]/20 bg-gradient-to-br from-[#c9a961]/[0.08] to-transparent p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-white">Technische Voraussetzungen</h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-[#c8c8ce]">
              {[
                "Enigma2-Receiver mit aktuellem, gepflegtem Image",
                "Netzwerkverbindung per LAN (empfohlen) oder stabilem WLAN",
                "OSCam-Binary passend zur Prozessorarchitektur",
                "Zugriff auf Plugin-Browser, FTP oder SSH",
                "Eigenes, gültiges Abonnement für verschlüsselte Programme",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckMark />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/[0.07] bg-[#111113] p-7">
              <h3 className="text-base font-semibold text-white">Vor der Entscheidung klären</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">
                Leistungsumfang, Laufzeit, unterstützte Geräte und Kontaktwege. Fragen Sie nach, bis alles klar ist.
              </p>
            </div>
            <div className="rounded-3xl border border-white/[0.07] bg-[#111113] p-7">
              <h3 className="text-base font-semibold text-white">Persönlich beraten lassen</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">
                Welche Leistungen unser OSCam-Service umfasst, sehen Sie unter{" "}
                <InlineLink href="/oscam-service">Leistungen und Pakete</InlineLink>. Fragen?{" "}
                <InlineLink href="/contact">Kontakt aufnehmen</InlineLink>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* D – OSCam für Enigma2                                                */
/* ------------------------------------------------------------------ */

const enigmaFactors = [
  {
    title: "Receiver-Hardware",
    text: "Tuner-Ausstattung, Arbeitsspeicher und Kartenleser bestimmen, wie viel Last OSCam stemmen muss und welche Funktionen nutzbar sind.",
    icon: "M4 7h16v10H4zM8 17v3m8-3v3M7 11h4",
  },
  {
    title: "Image-Version",
    text: "OpenATV, OpenPLi, VTi oder Dreambox OS: Jedes Image legt Pfade, Paketquellen und Softcam-Verwaltung etwas anders an.",
    icon: "M5 4h10l4 4v12H5zM14 4v5h5",
  },
  {
    title: "Prozessorarchitektur",
    text: "ARM, AArch64 oder MIPS – die OSCam-Binary muss exakt zur CPU passen, sonst startet sie nicht oder arbeitet fehlerhaft.",
    icon: "M8 8h8v8H8zM4 10h4M4 14h4M16 10h4M16 14h4M10 4v4M14 4v4M10 16v4M14 16v4",
  },
  {
    title: "Konfiguration",
    text: "DVB-API, Reader, Benutzer und WebIF werden über Textdateien gesteuert. Saubere Werte sind die Basis für Stabilität.",
    icon: "M4 6h10M4 12h16M4 18h7M17 4v4M14 16v4",
  },
];

export function EnigmaSection() {
  return (
    <section
      id="oscam-enigma2"
      aria-labelledby="oscam-enigma2-title"
      className="scroll-mt-24 border-y border-white/[0.06] bg-[#0e0e10] py-20 sm:py-28"
    >
      <HomeContainer>
        <ScrollReveal>
          <SectionHeading
            id="oscam-enigma2-title"
            eyebrow="OSCam für Enigma2"
            index="04"
            align="center"
            title="OSCam für Enigma2: Warum Hardware, Image und Architektur zusammenpassen müssen"
            intro="Enigma2 ist das Linux-basierte Betriebssystem vieler Sat-Receiver. Es stellt die Schnittstellen bereit, über die OSCam und iCam für Enigma2 mit Tuner und Decoder kommunizieren. Vier Faktoren entscheiden darüber, ob das Zusammenspiel reibungslos funktioniert."
          />
        </ScrollReveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {enigmaFactors.map((f, i) => (
            <li key={f.title}>
              <ScrollReveal delay={(i + 1) as 1 | 2 | 3 | 4} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/[0.07] bg-[#111113] p-7 transition-colors hover:border-[#c9a961]/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#c9a961]/25 bg-[#c9a961]/[0.07] text-[#e6cf9a]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={f.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-6 text-base font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">{f.text}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-12 max-w-3xl text-center text-[15px] leading-relaxed text-[#a3a3ab]">
          Praxis-Tipp: Aktualisieren Sie zuerst das Image und erst danach OSCam. So vermeiden Sie Konflikte zwischen
          alten Treibern und neuen Softcam-Versionen – ein Klassiker bei der Fehlersuche.
        </p>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* E/F/G – Receiver families                                            */
/* ------------------------------------------------------------------ */

type FamilyProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  paragraphs: React.ReactNode[];
  points: string[];
  cta: { href: string; label: string };
  image: { src: string; alt: string; caption: string };
  reverse?: boolean;
};

function FamilyBlock({ id, index, eyebrow, title, paragraphs, points, cta, image, reverse }: FamilyProps) {
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal className={reverse ? "lg:order-2" : ""}>
          <figure className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111113] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[3/2]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-5 py-3 text-xs text-[#8b8b94]">{image.caption}</figcaption>
          </figure>
        </ScrollReveal>

        <ScrollReveal delay={2} className={reverse ? "lg:order-1" : ""}>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c9a961]">
            <span className="font-mono text-[#c9a961]/70">{index}</span>
            <span aria-hidden className="h-px w-8 bg-[#c9a961]/50" />
            {eyebrow}
          </p>
          <h3 id={`${id}-title`} className={`${styles.display} mt-5 text-[1.75rem] leading-tight text-white sm:text-[2.1rem]`}>
            {title}
          </h3>
          <div className={`mt-6 text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose}`}>
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm text-[#c8c8ce]">
                <CheckMark />
                {p}
              </li>
            ))}
          </ul>
          <Cta href={cta.href} variant="ghost" className="mt-8">
            {cta.label}
            <ArrowIcon />
          </Cta>
        </ScrollReveal>
      </div>
    </article>
  );
}

export function ReceiverFamiliesSection() {
  return (
    <section aria-labelledby="familien-title" className="py-20 sm:py-28">
      <HomeContainer>
        <ScrollReveal>
          <SectionHeading
            id="familien-title"
            eyebrow="Receiver-Familien im Detail"
            align="center"
            title="VU+, Dreambox und Zgemma – was Sie je Hersteller wissen sollten"
            intro="Die Grundlagen sind überall gleich, die Details nicht. Hier finden Sie die wichtigsten Unterschiede und den direkten Weg zur passenden Anleitung."
          />
        </ScrollReveal>

        <div className="mt-16 flex flex-col gap-24">
          <FamilyBlock
            id="vu-plus"
            index="05"
            eyebrow="VU+ Receiver"
            title="OSCam VU+: bewährte 4K-Plattform mit großer Image-Auswahl"
            paragraphs={[
              "VU+ ist in Deutschland eine der beliebtesten Enigma2-Marken. Modelle wie Uno 4K SE, Duo 4K, Solo 4K, Ultimo 4K und Zero 4K setzen auf ARM-Prozessoren und werden von VTi, OpenATV und OpenPLi gut unterstützt.",
              <>
                Für OSCam auf VU+ ist vor allem die Wahl des Images entscheidend, weil es Paketquellen und
                Softcam-Verwaltung vorgibt. Alle Schritte und Besonderheiten zeigen wir auf unserer Seite{" "}
                <InlineLink href="/oscam-vu-plus">OSCam auf VU+ Receivern</InlineLink>.
              </>,
            ]}
            points={["ARM-Builds für alle 4K-Modelle", "Steckbare und FBC-Tuner", "VTi, OpenATV, OpenPLi", "Kartenleser je nach Modell"]}
            cta={{ href: "/oscam-vu-plus", label: "Zur OSCam VU+ Anleitung" }}
            image={{
              src: "/images/home page/oscam-vu-plus/oscam-vu-plus-rueckseite-anschluesse-installation.webp",
              alt: "VU+ Uno 4K SE Rückseite mit Anschlüssen und Übersicht zur OSCam-Installation",
              caption: "VU+ Uno 4K SE: Anschlüsse und Installationsschritte im Überblick.",
            }}
          />
          <FamilyBlock
            id="dreambox"
            index="06"
            eyebrow="Dreambox Receiver"
            reverse
            title="OSCam Dreambox: Premium-Hardware mit eigenem Betriebssystem"
            paragraphs={[
              "Dreambox-Receiver wie DM920, DM900 und Dreambox Two stehen für hochwertige Verarbeitung. Technisch nehmen sie eine Sonderrolle ein: Dreambox OS nutzt eine eigene Paketverwaltung und abweichende Pfade, sodass Anleitungen für andere Images nicht eins zu eins übertragbar sind.",
              <>
                Wer zwischen Dreambox OS und einem Community-Image wechselt, sollte seine Konfiguration vorher sichern.
                Details zu Paketen, Pfaden und typischen Stolpersteinen lesen Sie unter{" "}
                <InlineLink href="/oscam-dreambox">OSCam auf der Dreambox</InlineLink>.
              </>,
            ]}
            points={["DM920, DM900, Dreambox Two", "Dreambox OS mit dpkg/apt", "Community-Images möglich", "Architektur genau prüfen"]}
            cta={{ href: "/oscam-dreambox", label: "Zur OSCam Dreambox Anleitung" }}
            image={{
              src: "/images/home page/oscam-dreambox/oscam-dreambox-dm520-mini-hd-box-kompakt-design-v11802.webp",
              alt: "OSCam Dreambox: kompakter Dreambox DM520 mini Receiver mit OSCam-Anzeige im Frontpanel",
              caption: "Dreambox DM520 mini: kompaktes Dreambox-Modell mit OSCam.",
            }}
          />
          <FamilyBlock
            id="zgemma"
            index="07"
            eyebrow="Zgemma Receiver"
            title="OSCam Zgemma: viel Receiver für einen fairen Preis"
            paragraphs={[
              "Zgemma hat sich mit Modellen wie H9 Twin, H9S SE und H7 einen festen Platz erarbeitet. Die Geräte bieten 4K, teils Twin-Tuner und integriertes WLAN – und laufen zuverlässig mit OpenATV oder OpenPLi.",
              <>
                Bei Zgemma lohnt sich ein Blick auf den Image-Stand: Neuere Versionen bringen oft verbesserte Treiber
                für Tuner und DVB-API mit. Mehr dazu erfahren Sie auf der Seite{" "}
                <InlineLink href="/oscam-zgemma">OSCam auf Zgemma-Receivern</InlineLink>.
              </>,
            ]}
            points={["H9 Twin, H9S SE, H7", "OpenATV und OpenPLi", "WLAN bei vielen Modellen", "Aktuelles Image empfohlen"]}
            cta={{ href: "/oscam-zgemma", label: "Zur OSCam Zgemma Anleitung" }}
            image={{
              src: "/images/home page/oscam-zgemma/oscam-zgemma-h9-twin-se-unboxing-zubehoer-quick-start-guide.webp",
              alt: "Zgemma H9 Twin SE mit Verpackung, Fernbedienung, Netzteil und Schnellstartanleitung auf einem Holztisch",
              caption: "Zgemma H9 Twin SE: Lieferumfang und Schnellstart.",
            }}
          />
        </div>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* H – Installation und Konfiguration                                   */
/* ------------------------------------------------------------------ */

const installSteps = [
  {
    title: "Image prüfen",
    text: "Aktuelles Enigma2-Image installieren und die Prozessorarchitektur des Receivers ermitteln.",
  },
  {
    title: "OSCam installieren",
    text: "Paket über den Plugin-Browser oder per SSH mit dem Paketmanager des Images einspielen.",
  },
  {
    title: "Dateien konfigurieren",
    text: "oscam.conf, oscam.server und oscam.user anlegen, Rechte setzen und im richtigen Ordner ablegen.",
  },
  {
    title: "Testen & prüfen",
    text: "Softcam aktivieren, Webinterface auf Port 8888 öffnen und Reader-Status sowie Log kontrollieren.",
  },
];

export function InstallationSection() {
  return (
    <section
      id="installation"
      aria-labelledby="installation-title"
      className="scroll-mt-24 border-y border-white/[0.06] bg-[#0e0e10] py-20 sm:py-28"
    >
      <HomeContainer className="grid [&>*]:min-w-0 gap-14 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <SectionHeading
            id="installation-title"
            eyebrow="Installation und Konfiguration"
            index="08"
            title="OSCam Installation und Konfiguration – Schritt für Schritt zum stabilen System"
          />
          <div className={`mt-8 text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose}`}>
            <p>
              Eine saubere OSCam Installation beginnt nicht mit der Softcam, sondern mit dem Image. Erst wenn das
              Betriebssystem aktuell ist und Sie wissen, welche Architektur Ihr Receiver nutzt, wählen Sie die passende
              OSCam-Version aus.
            </p>
            <p>
              Bei der OSCam Konfiguration entscheiden wenige Zeilen über Erfolg oder Frust. Ein falscher Pfad, ein
              vergessener Abschnitt in der DVB-API-Einstellung oder ein Tippfehler im Reader reichen aus, damit nichts
              funktioniert. Typische Meldungen wie „Card offline“, Timeouts oder ein nicht erreichbares Webinterface
              lassen sich fast immer über das Log eingrenzen.
            </p>
            <p>
              Die ausführliche Anleitung mit Befehlen, Pfaden und Screenshots finden Sie unter{" "}
              <InlineLink href="/oscam-installieren">OSCam installieren</InlineLink>.
            </p>
          </div>

          <figure className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08]">
            <div className="relative aspect-[3/2]">
              <Image
                src="/images/home page/OSCam installieren/oscam-installieren-terminal-befehle-enigma2.webp"
                alt="OSCam Installation per SSH-Terminal auf einem Enigma2-Receiver mit Paketinstallation und oscam.conf"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 540px"
                className="object-cover"
              />
            </div>
          </figure>
        </ScrollReveal>

        <ScrollReveal delay={2}>
          <ol className="relative flex flex-col gap-4">
            {installSteps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 rounded-3xl border border-white/[0.07] bg-[#111113] p-6 sm:p-7">
                <span
                  className={`${styles.display} flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c9a961]/30 text-lg text-[#e6cf9a]`}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a3a3ab]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07] bg-[#0a0a0b] p-6 font-mono text-[12.5px] leading-6">
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#c9a961]">Wichtige Dateien</div>
            <div className="whitespace-nowrap text-[#d4d4d8]">
              <span className="text-[#8b8b94]">oscam.conf</span> &nbsp;→ globale Einstellungen, WebIF, DVB-API
            </div>
            <div className="whitespace-nowrap text-[#d4d4d8]">
              <span className="text-[#8b8b94]">oscam.server</span> → Reader und Protokolle
            </div>
            <div className="whitespace-nowrap text-[#d4d4d8]">
              <span className="text-[#8b8b94]">oscam.user</span> &nbsp;&nbsp;→ Clients und Benutzerrechte
            </div>
            <div className="whitespace-nowrap text-[#d4d4d8]">
              <span className="text-[#8b8b94]">oscam.dvbapi</span> → Prioritäten und Filter
            </div>
          </div>

          <Cta href="/oscam-installieren" className="mt-8 w-full sm:w-auto">
            Installationsanleitung öffnen
            <ArrowIcon />
          </Cta>
        </ScrollReveal>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* I – Technischer Support                                              */
/* ------------------------------------------------------------------ */

export function SupportSection() {
  return (
    <section id="support" aria-labelledby="support-title" className="scroll-mt-24 py-20 sm:py-28">
      <HomeContainer className="grid [&>*]:min-w-0 items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <ScrollReveal className="lg:order-2">
          <SectionHeading
            id="support-title"
            eyebrow="Technischer Support"
            index="09"
            title="Technischer Support vom OSCam iCam Anbieter – wenn der Receiver nicht mitspielt"
          />
          <div className={`mt-8 text-[16px] leading-[1.8] text-[#b4b4bc] ${styles.prose}`}>
            <p>
              Manchmal hilft die beste Anleitung nicht weiter. Dann unterstützen wir Sie persönlich – auf Deutsch und
              mit Blick auf Ihr konkretes Setup. Wir helfen bei der Einrichtung von OSCam und iCam, prüfen Ihre
              Konfigurationsdateien und werten gemeinsam mit Ihnen die Logdateien aus.
            </p>
            <p>
              Damit wir schnell helfen können, nennen Sie uns bitte Receiver-Modell, Image und OSCam-Version. Welche
              Leistungen unser Service im Einzelnen umfasst, lesen Sie unter{" "}
              <InlineLink href="/oscam-service">OSCam Service</InlineLink>.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ["Einrichtung", "OSCam & iCam auf Ihrem Receiver"],
              ["Konfiguration", "oscam.conf, .server, .user"],
              ["Fehleranalyse", "Gemeinsam anhand der Logs"],
              ["Kontaktwege", "Formular oder WhatsApp"],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
                <div className="text-sm font-semibold text-white">{t}</div>
                <div className="mt-0.5 text-[13px] text-[#a3a3ab]">{d}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Cta href="/oscam-service">
              Service-Leistungen ansehen
              <ArrowIcon />
            </Cta>
            <Cta href={WHATSAPP_DEFAULT_LINK} external variant="ghost">
              Frage per WhatsApp stellen
            </Cta>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={2} className="lg:order-1">
          <figure className="relative overflow-hidden rounded-3xl border border-white/[0.08] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[3/2]">
              <Image
                src="/images/home page/OSCam installieren/oscam-installieren-oscam-conf-konfiguration.webp"
                alt="OSCam Konfiguration: oscam.conf mit WebIF-Einstellungen im Editor neben einem VU+ Zero 4K Receiver"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
            </div>
            <figcaption className="bg-[#111113] px-5 py-3 text-xs text-[#8b8b94]">
              Saubere Konfigurationsdateien sind die Basis jeder stabilen Einrichtung.
            </figcaption>
          </figure>
        </ScrollReveal>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* J – Warum OSCam iCam Anbieter?                                       */
/* ------------------------------------------------------------------ */

const strengths = [
  {
    title: "Verständlich statt kryptisch",
    text: "Wir erklären Technik so, dass Sie nachvollziehen können, was auf Ihrem Receiver passiert – ohne Fachchinesisch.",
  },
  {
    title: "Fokus auf Enigma2",
    text: "Unsere Inhalte konzentrieren sich auf VU+, Dreambox, Zgemma und weitere Enigma2-Receiver – nicht auf alles gleichzeitig.",
  },
  {
    title: "Ehrliche Einordnung",
    text: "Wir sagen offen, was technisch möglich ist und was nicht, und weisen auf rechtliche Voraussetzungen hin.",
  },
  {
    title: "Ausführliche Anleitungen",
    text: "Eigene Ratgeber zu Installation, Konfiguration und typischen Fehlern – frei zugänglich auf dieser Website.",
  },
  {
    title: "Deutschsprachiger Kontakt",
    text: "Fragen beantworten wir auf Deutsch, per Kontaktformular oder WhatsApp, abgestimmt auf Ihr Gerät.",
  },
  {
    title: "Alles an einem Ort",
    text: "OSCam, iCam, Receiver-Kompatibilität und Support – gebündelt und logisch miteinander verknüpft.",
  },
];

export function WhyUsSection() {
  return (
    <section
      id="warum"
      aria-labelledby="warum-title"
      className="scroll-mt-24 border-y border-white/[0.06] bg-[#0e0e10] py-20 sm:py-28"
    >
      <HomeContainer>
        <ScrollReveal>
          <SectionHeading
            id="warum-title"
            eyebrow="Warum OSCam iCam Anbieter?"
            index="10"
            align="center"
            title={
              <>
                Warum <span className={styles.goldText}>OSCam iCam Anbieter.shop</span>?
              </>
            }
            intro="Keine großen Versprechen, sondern nachvollziehbare Stärken: Wissen, Klarheit und ein persönlicher Ansprechpartner."
          />
        </ScrollReveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s, i) => (
            <li key={s.title}>
              <ScrollReveal delay={((i % 3) + 1) as 1 | 2 | 3} className="h-full">
                <div className="h-full rounded-3xl border border-white/[0.07] bg-[#111113] p-7">
                  <div aria-hidden className="h-px w-10 bg-gradient-to-r from-[#c9a961] to-transparent" />
                  <h3 className="mt-5 text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">{s.text}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </HomeContainer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* L – Final CTA                                                        */
/* ------------------------------------------------------------------ */

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-title" className="py-20 sm:py-28">
      <HomeContainer>
        <ScrollReveal>
          <div className={`relative overflow-hidden rounded-[32px] border border-[#c9a961]/20 px-6 py-14 text-center sm:px-12 sm:py-20 ${styles.heroBg}`}>
            <div aria-hidden className={`pointer-events-none absolute inset-0 ${styles.gridLines}`} />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c9a961]">Nächster Schritt</p>
              <h2 id="final-cta-title" className={`${styles.display} mt-5 text-[2rem] leading-tight text-white sm:text-[2.75rem]`}>
                Ihr OSCam iCam Anbieter für ein sauberes Enigma2-Setup
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#b4b4bc] sm:text-[17px]">
                Stöbern Sie in unseren Anleitungen oder schreiben Sie uns direkt. Wir schauen uns Ihr Gerät, Ihr Image
                und Ihre Konfiguration an und sagen Ihnen ehrlich, wie es weitergeht.
              </p>
              <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Cta href="/contact">
                  Kontakt aufnehmen
                  <ArrowIcon />
                </Cta>
                <Cta href="/oscam-icam-kaufen" variant="ghost">
                  Pakete und Preise ansehen
                </Cta>
              </div>
              <nav aria-label="Weiterführende Seiten" className="mt-10">
                <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#8b8b94]">
                  {[
                    ["/oscam", "OSCam"],
                    ["/icam", "iCam"],
                    ["/oscam-installieren", "Installation"],
                    ["/oscam-service", "Service"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <InlineLink href={href}>{label}</InlineLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </ScrollReveal>
      </HomeContainer>
    </section>
  );
}
