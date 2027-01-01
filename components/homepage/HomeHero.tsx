import { buildWhatsAppLink } from "@/lib/whatsapp";
import styles from "./home.module.css";
import { ArrowIcon, Cta, HomeContainer } from "./primitives";
import { ReceiverIllustration } from "./ReceiverIllustration";

const quickLinks = [
  { href: "#oscam-icam", label: "OSCam iCam" },
  { href: "#oscam-anbieter", label: "OSCam Anbieter" },
  { href: "#oscam-subscription", label: "Subscription" },
  { href: "#receiver", label: "Receiver" },
  { href: "#installation", label: "Installation" },
  { href: "#faq", label: "FAQ" },
  { href: "/contact", label: "Kontakt" },
];

export function HomeHero() {
  return (
    <section aria-labelledby="home-h1" className={`relative overflow-hidden ${styles.heroBg}`}>
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${styles.gridLines}`} />

      <HomeContainer className="relative grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="flex flex-col items-start">
          <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#c9a961]/25 bg-[#c9a961]/[0.06] px-4 py-1.5 text-[12px] font-medium tracking-wide text-[#e6cf9a]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#c9a961]" />
            OSCam iCam Anbieter.shop · Moderne Lösungen für Enigma2-Receiver
          </p>

          <h1
            id="home-h1"
            className={`${styles.display} animate-fade-up-delay-1 mt-7 text-[2.35rem] leading-[1.06] text-white sm:text-[3.2rem] lg:text-[3.7rem]`}
          >
            <span className={styles.goldText}>OSCam iCam Anbieter</span>
            <span className="block text-white/95"> – Ihr OSCam Anbieter für Enigma2</span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/85">
            OSCam, iCam, Receiver-Kompatibilität und technische Informationen an einem Ort.
          </p>
          <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-[15px] leading-relaxed text-[#a3a3ab] sm:text-base">
            Als OSCam Anbieter erklären wir verständlich, wie OSCam iCam auf VU+, Dreambox und Zgemma arbeiten, welche Images und
            Einstellungen wirklich zählen – und helfen Ihnen persönlich, wenn Ihr Receiver nicht so läuft, wie er soll.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Cta href={buildWhatsAppLink("Hallo, ich möchte gerne ein Angebot kaufen.")} external>
              Jetzt kaufen
              <ArrowIcon />
            </Cta>
            <Cta href="#receiver" variant="ghost">
              Kompatible Receiver ansehen
            </Cta>
          </div>

          <nav aria-label="Themen auf dieser Seite" className="animate-fade-up-delay-3 mt-10 w-full">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[#8b8b94]">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-2 transition-colors hover:text-[#e6cf9a]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
          <div className="absolute inset-x-8 top-10 h-64 rounded-full bg-[#c9a961]/15 blur-[90px]" />

          <div className="relative rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-7">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8b8b94]">
              <span>Enigma2 · Softcam</span>
              <span className="flex items-center gap-2 normal-case tracking-normal text-[#9ef0b4]">
                <span className={`h-2 w-2 rounded-full bg-[#86efac] ${styles.pulseDot}`} />
                OSCam läuft
              </span>
            </div>

            <div className={`mt-6 ${styles.float}`}>
              <ReceiverIllustration model="ENIGMA2 4K" display="OSCam · READY" shape="wide" className="h-auto w-full" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["Image", "OpenATV · VTi"],
                ["Architektur", "ARM · MIPS"],
                ["WebIF", "Port 8888"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/[0.06] bg-black/30 px-2 py-3">
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#8b8b94]">{k}</div>
                  <div className="mt-1 text-[12px] font-semibold text-white sm:text-[13px]">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* floating config card */}
          <div
            className={`relative z-10 -mt-3 hidden w-60 rounded-2xl lg:-ml-8 border border-[#c9a961]/20 bg-[#101012]/95 p-4 font-mono text-[11px] leading-5 shadow-2xl backdrop-blur sm:block ${styles.floatSlow}`}
          >
            <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#c9a961]">oscam.conf</div>
            <div className="text-[#8b8b94]">[global]</div>
            <div className="text-[#d4d4d8]">logfile = stdout</div>
            <div className="text-[#8b8b94]">[dvbapi]</div>
            <div className="text-[#d4d4d8]">enabled = 1</div>
          </div>

          <div
            className={`absolute -top-14 right-4 z-10 hidden rounded-2xl border border-white/10 bg-[#101012]/95 px-4 py-3 shadow-2xl sm:block ${styles.float}`}
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#8b8b94]">Receiver-Familien</div>
            <div className="mt-1 text-sm font-semibold text-white">VU+ · Dreambox · Zgemma</div>
          </div>
        </div>
      </HomeContainer>

      <div aria-hidden className={styles.hairline} />
    </section>
  );
}
