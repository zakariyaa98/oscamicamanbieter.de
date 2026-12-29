import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import styles from "./home.module.css";
import { otherFamilies, receivers } from "./home-content";
import { ArrowIcon, HomeContainer, InlineLink, SectionHeading } from "./primitives";
import { ReceiverIllustration } from "./ReceiverIllustration";

export function DeviceShowcase() {
  return (
    <section id="receiver" aria-labelledby="receiver-title" className="scroll-mt-24 py-20 sm:py-28">
      <HomeContainer>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="receiver-title"
            eyebrow="Kompatible Receiver"
            title={
              <>
                Enigma2-Receiver, mit denen <span className={styles.goldText}>OSCam</span> zuverlässig arbeitet
              </>
            }
            intro="Eine Auswahl verbreiteter Modelle der drei wichtigsten Receiver-Familien in Deutschland. Entscheidend für die Kompatibilität sind immer Prozessorarchitektur, Image-Version und ein passender OSCam-Build."
          />
          <p className="max-w-sm text-sm leading-relaxed text-[#8b8b94]">
            Abbildungen mit Fotos zeigen das jeweilige Modell. Wo kein Foto vorliegt, nutzen wir eine neutrale technische
            Illustration.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {receivers.map((r, i) => (
            <li key={r.name} className="h-full">
              <ScrollReveal delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-[#111113] transition-colors duration-300 hover:border-[#c9a961]/35">
                  <div
                    className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${
                      r.image ? styles.studio : styles.studioDark
                    }`}
                  >
                    {r.image ? (
                      <Image
                        src={r.image.src}
                        alt={r.image.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 280px"
                        className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : r.illustration ? (
                      <ReceiverIllustration
                        model={r.illustration.model}
                        shape={r.illustration.shape}
                        label={`Technische Illustration eines ${r.name} Enigma2-Receivers`}
                        className="h-auto w-[88%] transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e6cf9a]">
                      {r.family}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-white">{r.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a3a3ab]">{r.description}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4">
                      {r.facts.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[13px] text-[#c8c8ce]">
                          <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#c9a961]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={r.href}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#e6cf9a] transition-colors hover:text-white"
                    >
                      {r.linkLabel}
                      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h3 className="text-base font-semibold text-white">Weitere Enigma2-Receiver-Familien</h3>
            <p className="mt-1 text-sm text-[#a3a3ab]">
              Auch andere Hersteller mit Enigma2-Image sind nutzbar. Die Grundlagen erklärt unser{" "}
              <InlineLink href="/oscam">OSCam-Leitfaden</InlineLink>.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {otherFamilies.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-[#c8c8ce]"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </HomeContainer>
    </section>
  );
}
